import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';

const app = express();
const port = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json());

const gmailUser = String(process.env.GMAIL_USER || '').trim();
const gmailAppPassword = String(process.env.GMAIL_APP_PASSWORD || '').trim();
const auditToEmail = String(process.env.AUDIT_TO_EMAIL || gmailUser).trim();

const isConfigured = Boolean(gmailUser && gmailAppPassword && auditToEmail);

const transporter = isConfigured
  ? nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    })
  : null;

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'audit-mailer', configured: isConfigured });
});

app.post('/api/audit', async (req, res) => {
  if (!transporter) {
    return res.status(500).json({
      ok: false,
      message: 'Mailer is not configured. Set GMAIL_USER, GMAIL_APP_PASSWORD, and AUDIT_TO_EMAIL.',
    });
  }

  const fullName = String(req.body?.fullName || '').trim();
  const websiteUrl = String(req.body?.websiteUrl || '').trim();
  const contactEmail = String(req.body?.contactEmail || '').trim();

  if (!websiteUrl || !contactEmail) {
    return res.status(400).json({ ok: false, message: 'websiteUrl and contactEmail are required.' });
  }

  const subject = `New Audit Lead: ${websiteUrl}`;
  const text = [
    'New audit request',
    '',
    `Website: ${websiteUrl}`,
    `Email: ${contactEmail}`,
    `Name: ${fullName || 'N/A'}`,
    `Received At: ${new Date().toISOString()}`,
  ].join('\n');

  const html = `
    <h2>New audit request</h2>
    <p><strong>Website:</strong> ${websiteUrl}</p>
    <p><strong>Email:</strong> ${contactEmail}</p>
    <p><strong>Name:</strong> ${fullName || 'N/A'}</p>
    <p><strong>Received At:</strong> ${new Date().toISOString()}</p>
  `;

  try {
    await transporter.sendMail({
      from: `WebGlazer Leads <${gmailUser}>`,
      to: auditToEmail,
      replyTo: contactEmail,
      subject,
      text,
      html,
    });

    return res.json({ ok: true });
  } catch (error) {
    console.error('Failed to send audit email', error);
    return res.status(500).json({ ok: false, message: 'Failed to send email.' });
  }
});

app.listen(port, () => {
  console.log(`[audit-mailer] listening on http://localhost:${port}`);
});
