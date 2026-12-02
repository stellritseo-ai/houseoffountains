import crypto from 'node:crypto';

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_LENGTH = 5;
const CAPTCHA_TTL_MS = 5 * 60 * 1000; // 5 minutes
const MIN_HUMAN_SOLVE_MS = 1800; // Reject instant bot submits (< 1.8s)

// Single-use nonce store to prevent replay or brute-forcing a token
const usedTokens = new Map();

function getCaptchaSecret() {
  if (!process.env.CAPTCHA_SECRET || process.env.CAPTCHA_SECRET.length < 16) {
    throw new Error(
      'CAPTCHA_SECRET must be configured in .env (at least 16 characters).',
    );
  }
  return process.env.CAPTCHA_SECRET;
}

function pruneUsedTokens(now) {
  for (const [id, exp] of usedTokens.entries()) {
    if (exp <= now) {
      usedTokens.delete(id);
    }
  }
}

function randomInt(min, max) {
  return crypto.randomInt(min, max + 1);
}

function generateCode() {
  let code = '';
  for (let i = 0; i < CODE_LENGTH; i += 1) {
    code += ALPHABET[crypto.randomInt(0, ALPHABET.length)];
  }
  return code;
}

function hashAnswer(secret, id, code) {
  return crypto
    .createHmac('sha256', secret)
    .update(`${id}:${code.trim().toUpperCase()}`)
    .digest('base64url');
}

function signPayload(secret, encodedPayload) {
  return crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');
}

function renderCaptchaSvg(code) {
  const width = 220;
  const height = 64;
  const colors = ['#704B2C', '#35364A', '#1E293B', '#5C3D23', '#2B2C3E'];

  const noisePaths = [];
  for (let i = 0; i < 6; i += 1) {
    const x1 = randomInt(4, 30);
    const y1 = randomInt(8, height - 8);
    const cx = randomInt(60, 160);
    const cy = randomInt(4, height - 4);
    const x2 = randomInt(width - 30, width - 4);
    const y2 = randomInt(8, height - 8);
    const color = colors[i % colors.length];
    const opacity = (0.18 + (i % 3) * 0.08).toFixed(2);
    noisePaths.push(
      `<path d="M ${x1} ${y1} Q ${cx} ${cy} ${x2} ${y2}" stroke="${color}" stroke-width="${1.2 + (i % 2) * 0.5}" fill="none" opacity="${opacity}" />`,
    );
  }

  const dots = [];
  for (let i = 0; i < 28; i += 1) {
    const cx = randomInt(6, width - 6);
    const cy = randomInt(6, height - 6);
    const r = (0.8 + (i % 3) * 0.5).toFixed(1);
    const color = colors[i % colors.length];
    dots.push(`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" opacity="0.24" />`);
  }

  const chars = code.split('').map((char, idx) => {
    const x = 28 + idx * 38 + randomInt(-4, 4);
    const y = 42 + randomInt(-5, 6);
    const rotate = randomInt(-18, 18);
    const fontSize = randomInt(29, 34);
    const color = colors[crypto.randomInt(0, colors.length)];
    return `<text x="${x}" y="${y}" fill="${color}" font-family="Georgia, 'Times New Roman', serif" font-size="${fontSize}" font-weight="700" text-anchor="middle" transform="rotate(${rotate} ${x} ${y})" letter-spacing="1">${char}</text>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Security verification code">
  <defs>
    <linearGradient id="hofCapBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FAF6F1" />
      <stop offset="100%" stop-color="#EFE8DF" />
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" rx="8" fill="url(#hofCapBg)" />
  ${dots.join('\n  ')}
  ${noisePaths.join('\n  ')}
  ${chars.join('\n  ')}
</svg>`;
}

export function createCaptchaChallenge() {
  const secret = getCaptchaSecret();
  const now = Date.now();
  pruneUsedTokens(now);

  const id = crypto.randomBytes(12).toString('base64url');
  const code = generateCode();
  const payload = {
    id,
    hash: hashAnswer(secret, id, code),
    iat: now,
    exp: now + CAPTCHA_TTL_MS,
  };

  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString(
    'base64url',
  );
  const signature = signPayload(secret, encodedPayload);

  return {
    token: `${encodedPayload}.${signature}`,
    svg: renderCaptchaSvg(code),
    expiresInSeconds: Math.floor(CAPTCHA_TTL_MS / 1000),
  };
}

export function verifyCaptchaChallenge(token, userAnswer) {
  if (typeof token !== 'string' || typeof userAnswer !== 'string') {
    return { valid: false, reason: 'Please complete the CAPTCHA verification.' };
  }

  const cleanAnswer = userAnswer.trim().toUpperCase();
  if (!cleanAnswer || cleanAnswer.length !== CODE_LENGTH) {
    return { valid: false, reason: 'Invalid CAPTCHA code. Please try again.' };
  }

  const parts = token.split('.');
  if (parts.length !== 2) {
    return { valid: false, reason: 'Invalid CAPTCHA token. Please refresh and try again.' };
  }

  const [encodedPayload, providedSig] = parts;
  const secret = getCaptchaSecret();
  const expectedSig = signPayload(secret, encodedPayload);

  const sigBufA = Buffer.from(providedSig, 'utf8');
  const sigBufB = Buffer.from(expectedSig, 'utf8');
  if (sigBufA.length !== sigBufB.length || !crypto.timingSafeEqual(sigBufA, sigBufB)) {
    return { valid: false, reason: 'Invalid CAPTCHA signature. Please refresh.' };
  }

  let payload;
  try {
    payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));
  } catch {
    return { valid: false, reason: 'Malformed CAPTCHA challenge. Please refresh.' };
  }

  const now = Date.now();
  pruneUsedTokens(now);

  if (!payload?.id || !payload?.hash || !payload?.exp || !payload?.iat) {
    return { valid: false, reason: 'Invalid CAPTCHA challenge. Please refresh.' };
  }

  if (now > payload.exp) {
    return { valid: false, reason: 'CAPTCHA expired. Please enter the new code.' };
  }

  if (usedTokens.has(payload.id)) {
    return {
      valid: false,
      reason: 'This CAPTCHA was already used. Please enter the new code.',
    };
  }

  if (now - payload.iat < MIN_HUMAN_SOLVE_MS) {
    return {
      valid: false,
      reason: 'Submission was too fast. Please wait a moment and try again.',
    };
  }

  // Mark challenge as consumed on any verification attempt (prevents brute force)
  usedTokens.set(payload.id, payload.exp);

  const actualHash = hashAnswer(secret, payload.id, cleanAnswer);
  const hashBufA = Buffer.from(actualHash, 'utf8');
  const hashBufB = Buffer.from(payload.hash, 'utf8');
  if (
    hashBufA.length !== hashBufB.length ||
    !crypto.timingSafeEqual(hashBufA, hashBufB)
  ) {
    return { valid: false, reason: 'Incorrect CAPTCHA code. Please try the new code.' };
  }

  return { valid: true };
}
