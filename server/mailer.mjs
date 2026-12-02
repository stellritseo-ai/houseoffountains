import nodemailer from 'nodemailer';

let cachedTransporter = null;

function getTransporter() {
  if (cachedTransporter) return cachedTransporter;

  const host = process.env.SMTP_HOST || 'smtppro.zoho.com';
  const port = Number(process.env.SMTP_PORT || 465);
  const secure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : port === 465;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!user || !pass) {
    throw new Error(
      'SMTP_USER and SMTP_PASS must be configured in .env to send emails.',
    );
  }

  cachedTransporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
    pool: true,
    maxConnections: 3,
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });

  return cachedTransporter;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHeader(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

export async function verifySmtpConnection() {
  const transporter = getTransporter();
  await transporter.verify();
  return true;
}

export async function sendFormNotificationEmail({
  formType,
  firstName,
  lastName,
  email,
  phone,
  quoteType,
  message,
  pageUrl,
  geoInfo,
}) {
  const transporter = getTransporter();
  const mailFrom =
    process.env.MAIL_FROM || `The House of Fountains <${process.env.SMTP_USER}>`;
  const mailTo = process.env.MAIL_TO || process.env.SMTP_USER;

  const fullName = [firstName, lastName].filter(Boolean).join(' ') || 'Website Visitor';
  const isQuote = formType === 'quote';
  const formLabel = isQuote ? 'Price / Custom Quote Request' : 'Contact Us Inquiry';
  const subject = sanitizeHeader(
    isQuote
      ? `[Quote Request: ${quoteType || 'General'}] from ${fullName} — The House of Fountains`
      : `[Contact Inquiry] from ${fullName} — The House of Fountains`,
  );

  const submittedAt = new Date().toLocaleString('en-US', {
    timeZone: 'America/Chicago',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  const rows = [
    { label: 'Form Type', value: formLabel },
    { label: 'Full Name', value: fullName },
    { label: 'Email', value: email, href: `mailto:${encodeURIComponent(email)}` },
    { label: 'Phone', value: phone, href: `tel:${phone.replace(/[^\d+]/g, '')}` },
    ...(isQuote && quoteType ? [{ label: 'Collection / Quote Type', value: quoteType }] : []),
    { label: 'Message', value: message || '—' },
  ];

  const htmlRows = rows
    .map(
      ({ label, value, href }) => `
      <tr>
        <td style="padding:12px 16px;border-bottom:1px solid #EAE3DA;width:180px;font-weight:600;color:#35364A;vertical-align:top;font-size:14px;">
          ${escapeHtml(label)}
        </td>
        <td style="padding:12px 16px;border-bottom:1px solid #EAE3DA;color:#0F172A;font-size:14px;line-height:1.6;white-space:pre-wrap;">
          ${
            href
              ? `<a href="${escapeHtml(href)}" style="color:#704B2C;text-decoration:underline;">${escapeHtml(value)}</a>`
              : escapeHtml(value)
          }
        </td>
      </tr>`,
    )
    .join('');

  const html = `<!doctype html>
<html lang="en">
<body style="margin:0;padding:24px;background:#F5F2F0;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">
  <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:640px;margin:0 auto;background:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #E5DFD7;box-shadow:0 10px 30px rgba(15,23,42,0.06);">
    <tr>
      <td style="background:#35364A;padding:24px 28px;border-bottom:4px solid #704B2C;">
        <div style="font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#E2C6A0;font-weight:700;margin-bottom:6px;">
          The House of Fountains · Website Lead
        </div>
        <h1 style="margin:0;color:#FFFFFF;font-size:21px;font-weight:700;">
          ${escapeHtml(formLabel)}
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:20px 12px;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;">
          ${htmlRows}
        </table>
      </td>
    </tr>
    <tr>
      <td style="background:#FAF7F4;padding:16px 28px;border-top:1px solid #EAE3DA;font-size:12px;color:#64748B;line-height:1.6;">
        <div><strong>Submitted:</strong> ${escapeHtml(submittedAt)} (Central Time)</div>
        ${pageUrl ? `<div><strong>Page:</strong> ${escapeHtml(pageUrl)}</div>` : ''}
        <div><strong>Region / IP:</strong> ${escapeHtml(geoInfo?.country || 'Unknown')} (${escapeHtml(geoInfo?.ip || 'N/A')})</div>
      </td>
    </tr>
  </table>
</body>
</html>`;

  const textLines = [
    `The House of Fountains — ${formLabel}`,
    '========================================',
    ...rows.map((r) => `${r.label}: ${r.value}`),
    '----------------------------------------',
    `Submitted: ${submittedAt} (Central Time)`,
    ...(pageUrl ? [`Page: ${pageUrl}`] : []),
    `Region / IP: ${geoInfo?.country || 'Unknown'} (${geoInfo?.ip || 'N/A'})`,
  ];

  const info = await transporter.sendMail({
    from: mailFrom,
    to: mailTo,
    replyTo: sanitizeHeader(email),
    subject,
    text: textLines.join('\n'),
    html,
  });

  return { messageId: info.messageId };
}
