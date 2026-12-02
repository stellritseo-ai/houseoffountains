import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { createCaptchaChallenge, verifyCaptchaChallenge } from './captcha.mjs';
import {
  checkGeoBlock,
  extractClientIp,
  geoBlockApiMiddleware,
  geoBlockPageMiddleware,
} from './geoBlock.mjs';
import { sendFormNotificationEmail } from './mailer.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

const app = express();
const PORT = Number(process.env.PORT || 3001);
const RATE_LIMIT_WINDOW_MS = Number(
  process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000,
);
const RATE_LIMIT_MAX_REQUESTS = Number(
  process.env.RATE_LIMIT_MAX_REQUESTS || 8,
);

app.set('trust proxy', 1);
app.disable('x-powered-by');

app.use(express.json({ limit: '50kb' }));
app.use(express.urlencoded({ extended: false, limit: '50kb' }));

// Security headers
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Lightweight in-memory IP rate limiter for form submissions
const submitBuckets = new Map();

function rateLimitSubmissions(req, res, next) {
  const now = Date.now();
  const ip = extractClientIp(req) || 'unknown';
  const entry = submitBuckets.get(ip);

  if (!entry || entry.resetAt <= now) {
    submitBuckets.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return next();
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    const retryAfterSec = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
    res.setHeader('Retry-After', String(retryAfterSec));
    return res.status(429).json({
      ok: false,
      code: 'RATE_LIMITED',
      error:
        'Too many submissions from your connection. Please wait a few minutes or call (615) 568-3154.',
    });
  }

  entry.count += 1;
  return next();
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Geo-block check endpoint (returns 403 for SG & CN)
app.get('/api/geo-status', (req, res) => {
  const geo = checkGeoBlock(req);
  res.setHeader('Cache-Control', 'no-store');
  if (geo.blocked) {
    return res.status(403).json({
      ok: false,
      blocked: true,
      code: 'GEO_BLOCKED',
      country: geo.country,
      message:
        'We are sorry, but this website is currently unavailable in your region.',
    });
  }
  return res.json({
    ok: true,
    blocked: false,
    country: geo.country,
  });
});

// Generate fresh server-signed SVG CAPTCHA challenge
app.get('/api/captcha', geoBlockApiMiddleware, (_req, res) => {
  try {
    const challenge = createCaptchaChallenge();
    res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
    return res.json({
      ok: true,
      token: challenge.token,
      svg: challenge.svg,
      expiresInSeconds: challenge.expiresInSeconds,
    });
  } catch (err) {
    console.error('[captcha] failed to generate challenge:', err.message);
    return res.status(500).json({
      ok: false,
      error: 'Unable to initialize security verification. Please reload.',
    });
  }
});

// Unified form submission endpoint (Contact Us & Get Price)
app.post(
  '/api/submit-form',
  geoBlockApiMiddleware,
  rateLimitSubmissions,
  async (req, res) => {
    try {
      const body = req.body || {};

      // 1. Honeypot trap — silent rejection for bots filling hidden fields
      if (typeof body.website_url === 'string' && body.website_url.trim() !== '') {
        return res.status(400).json({
          ok: false,
          code: 'BOT_DETECTED',
          error: 'Automated submissions are not allowed.',
        });
      }

      // 2. Verify signed server-side CAPTCHA
      const captchaResult = verifyCaptchaChallenge(
        body.captcha_token,
        body.captcha_answer,
      );
      if (!captchaResult.valid) {
        return res.status(400).json({
          ok: false,
          code: 'INVALID_CAPTCHA',
          error: captchaResult.reason,
        });
      }

      // 3. Validate & normalize form fields
      const formType = body.form_type === 'quote' ? 'quote' : 'contact';
      const firstName = String(body.first_name || '').trim().slice(0, 100);
      const lastName = String(body.last_name || '').trim().slice(0, 100);
      const email = String(body.email || '').trim().slice(0, 180);
      const phone = String(body.phone || '').trim().slice(0, 40);
      const quoteType = String(body.quote_type || '').trim().slice(0, 80);
      const message = String(body.message || '').trim().slice(0, 4000);
      const pageUrl = String(body.page_url || '').trim().slice(0, 300);

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!email || !emailRegex.test(email)) {
        return res.status(400).json({
          ok: false,
          code: 'VALIDATION_ERROR',
          error: 'Please enter a valid email address.',
        });
      }

      if (!phone || phone.length < 6) {
        return res.status(400).json({
          ok: false,
          code: 'VALIDATION_ERROR',
          error: 'Please enter a valid phone number.',
        });
      }

      if (formType === 'quote') {
        const allowedQuotes = [
          'Fountains',
          'Architectural',
          'Statuary',
          'Planters',
        ];
        if (!allowedQuotes.includes(quoteType)) {
          return res.status(400).json({
            ok: false,
            code: 'VALIDATION_ERROR',
            error: 'Please select a valid quote category.',
          });
        }
      }

      // 4. Deliver via Zoho Mail SMTP
      await sendFormNotificationEmail({
        formType,
        firstName,
        lastName,
        email,
        phone,
        quoteType,
        message,
        pageUrl,
        geoInfo: req.geoInfo,
      });

      return res.json({
        ok: true,
        message:
          'Your submission was successful. Our team will reach out shortly.',
      });
    } catch (err) {
      console.error('[submit-form] delivery error:', err.message);
      return res.status(500).json({
        ok: false,
        code: 'MAIL_ERROR',
        error:
          'We could not deliver your message right now. Please call us directly at (615) 568-3154.',
      });
    }
  },
);

// Production static serving + site-wide geo-blocking for SG & CN
const shouldServeStatic =
  process.env.NODE_ENV === 'production' ||
  process.env.SERVE_STATIC === 'true';

if (shouldServeStatic && fs.existsSync(path.join(DIST_DIR, 'index.html'))) {
  app.use(geoBlockPageMiddleware);
  app.use(express.static(DIST_DIR, { maxAge: '7d', index: false }));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(
    `[HOF Server] Running on http://localhost:${PORT} (Blocked countries: ${process.env.BLOCKED_COUNTRIES || 'SG,CN'})`,
  );
});
