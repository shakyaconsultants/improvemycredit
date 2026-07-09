import nodemailer from "nodemailer";
import { validateEnquiry, EnquiryError, mapSmtpError } from "./validateEnquiry.js";

const PLACEHOLDER_PATTERNS = [
  /your-email@gmail\.com/i,
  /your-app-password/i,
  /your@gmail\.com/i,
];

function assertSmtpConfigured() {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;

  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new EnquiryError(
      "SMTP is not configured. Set SMTP_HOST, SMTP_USER, and SMTP_PASS in .env.",
      "SMTP_CONFIG"
    );
  }

  const values = [SMTP_HOST, SMTP_USER, SMTP_PASS];
  if (values.some((value) => PLACEHOLDER_PATTERNS.some((pattern) => pattern.test(value)))) {
    throw new EnquiryError(
      "SMTP credentials are still placeholders. Update .env with your real Gmail address and App Password.",
      "SMTP_CONFIG"
    );
  }
}

function getTransporter() {
  assertSmtpConfigured();

  const tlsRejectUnauthorized = process.env.SMTP_TLS_REJECT_UNAUTHORIZED !== "false";

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    tls: {
      minVersion: "TLSv1.2",
      rejectUnauthorized: tlsRejectUnauthorized,
    },
  });
}

function buildEmailContent(enquiry) {
  const lines = [
    ["Full Name", enquiry.full_name],
    ["Mobile", enquiry.mobile],
    ["Email", enquiry.email],
    ["Total Outstanding Debts", enquiry.total_debt],
    ["Number of Creditors", enquiry.num_creditors],
    ["Homeowner or Tenant", enquiry.property_status],
  ];

  const text = [
    "New enquiry from improvemycredit.org.uk",
    "",
    ...lines.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  const html = `
    <h2>New enquiry from improvemycredit.org.uk</h2>
    <table cellpadding="6" cellspacing="0" border="0">
      ${lines
        .map(
          ([label, value]) =>
            `<tr><td><strong>${label}</strong></td><td>${value}</td></tr>`
        )
        .join("")}
    </table>
  `;

  return { text, html };
}

export async function sendEnquiry(rawData) {
  const enquiry = validateEnquiry(rawData);

  try {
    const transporter = getTransporter();
    const { text, html } = buildEmailContent(enquiry);

    const to = process.env.ENQUIRY_TO || "info@improvemycredit.org.uk";
    const from =
      process.env.SMTP_FROM || `"Improve My Credit" <${process.env.SMTP_USER}>`;

    await transporter.sendMail({
      from,
      to,
      replyTo: enquiry.email,
      subject: `New enquiry from ${enquiry.full_name}`,
      text,
      html,
    });

    return { success: true };
  } catch (err) {
    throw mapSmtpError(err);
  }
}

export function checkSmtpConfig() {
  try {
    assertSmtpConfigured();
    return { ok: true };
  } catch (err) {
    return { ok: false, message: err.message, code: err.code };
  }
}
