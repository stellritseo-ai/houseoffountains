import geoip from 'geoip-lite';

const COUNTRY_NAMES = {
  SG: 'Singapore',
  CN: 'China',
};

export function getBlockedCountries() {
  const raw = process.env.BLOCKED_COUNTRIES || 'SG,CN';
  return new Set(
    raw
      .split(',')
      .map((code) => code.trim().toUpperCase())
      .filter((code) => /^[A-Z]{2}$/.test(code)),
  );
}

export function extractClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  let ip = '';
  if (typeof forwarded === 'string' && forwarded.trim()) {
    ip = forwarded.split(',')[0].trim();
  } else if (Array.isArray(forwarded) && forwarded.length > 0) {
    ip = forwarded[0].trim();
  } else {
    ip = req.ip || req.socket?.remoteAddress || '';
  }

  // Strip IPv6-mapped IPv4 prefix (e.g., ::ffff:1.2.3.4)
  if (ip.startsWith('::ffff:')) {
    ip = ip.slice(7);
  }
  return ip;
}

export function detectClientCountry(req) {
  // 1. Trusted CDN / reverse-proxy geo headers (Cloudflare, Vercel, CloudFront, Nginx/GeoIP)
  const headerCandidates = [
    req.headers['cf-ipcountry'],
    req.headers['x-vercel-ip-country'],
    req.headers['cloudfront-viewer-country'],
    req.headers['x-country-code'],
    req.headers['x-geo-country'],
  ];

  for (const val of headerCandidates) {
    if (typeof val === 'string') {
      const code = val.trim().toUpperCase();
      if (/^[A-Z]{2}$/.test(code) && code !== 'XX' && code !== 'T1') {
        return { country: code, source: 'header', ip: extractClientIp(req) };
      }
    }
  }

  // 2. Local offline MaxMind IP lookup via geoip-lite
  const ip = extractClientIp(req);
  if (ip && ip !== '127.0.0.1' && ip !== '::1' && ip !== 'localhost') {
    const lookup = geoip.lookup(ip);
    if (lookup && lookup.country) {
      return {
        country: lookup.country.toUpperCase(),
        source: 'geoip',
        ip,
      };
    }
  }

  return { country: null, source: 'unknown', ip };
}

export function checkGeoBlock(req) {
  const blockedSet = getBlockedCountries();
  const { country, source, ip } = detectClientCountry(req);
  const blocked = Boolean(country && blockedSet.has(country));
  return {
    blocked,
    country,
    countryName: country ? COUNTRY_NAMES[country] || country : null,
    source,
    ip,
  };
}

export function geoBlockApiMiddleware(req, res, next) {
  const geo = checkGeoBlock(req);
  req.geoInfo = geo;

  if (geo.blocked) {
    return res.status(403).json({
      ok: false,
      code: 'GEO_BLOCKED',
      blocked: true,
      country: geo.country,
      error:
        'Access and form submissions are not available from your country or region.',
    });
  }

  return next();
}

export function geoBlockPageMiddleware(req, res, next) {
  // Never block health check or geo-status JSON probe
  if (req.path === '/api/health' || req.path === '/api/geo-status') {
    return next();
  }

  const geo = checkGeoBlock(req);
  req.geoInfo = geo;

  if (!geo.blocked) {
    return next();
  }

  if (req.path.startsWith('/api/')) {
    return res.status(403).json({
      ok: false,
      code: 'GEO_BLOCKED',
      blocked: true,
      country: geo.country,
      error:
        'Access and form submissions are not available from your country or region.',
    });
  }

  return res.status(403).type('html').send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Access Restricted | The House of Fountains</title>
  <style>
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      background: #F5F2F0;
      color: #0F172A;
      font-family: Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      padding: 24px;
    }
    .card {
      max-width: 520px;
      background: #FFFFFF;
      border: 1px solid #E5DFD7;
      border-radius: 16px;
      padding: 40px 32px;
      text-align: center;
      box-shadow: 0 18px 48px rgba(15, 23, 42, 0.08);
    }
    .badge {
      display: inline-block;
      padding: 6px 14px;
      border-radius: 999px;
      background: #704B2C;
      color: #FFFFFF;
      font-size: 12px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 18px;
    }
    h1 {
      margin: 0 0 12px;
      font-size: 26px;
      color: #35364A;
    }
    p {
      margin: 0;
      font-size: 15px;
      line-height: 1.65;
      color: #475569;
    }
  </style>
</head>
<body>
  <main class="card">
    <span class="badge">Access Restricted</span>
    <h1>The House of Fountains</h1>
    <p>We are sorry, but this website is currently unavailable in your region.</p>
  </main>
</body>
</html>`);
}
