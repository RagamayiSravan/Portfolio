import nodemailer from "nodemailer";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitize(value, maxLength) {
  return String(value ?? "").trim().slice(0, maxLength);
}

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEmailMarkup({ name, email, subject, message }) {
  return {
    text: `Portfolio Contact Submission\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
    html: `
      <div style="font-family: Inter, Arial, sans-serif; color: #0f172a; line-height: 1.6; max-width: 600px;">
        <h2 style="margin: 0 0 16px; color: #0a1628;">New Portfolio Contact Message</h2>
        <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 4px 0;"><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(subject)}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
      </div>
    `,
  };
}

async function sendWithResend({ apiKey, fromEmail, toEmail, name, email, subject, message }) {
  const { text, html } = buildEmailMarkup({ name, email, subject, message });
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `[Portfolio] ${subject}`,
      text,
      html,
    }),
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`Resend API error (${response.status}): ${details}`);
  }
}

async function sendWithSmtp({ toEmail, name, email, subject, message }) {
  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  const { text, html } = buildEmailMarkup({ name, email, subject, message });
  await transporter.sendMail({
    from: process.env.SMTP_FROM || `"Portfolio Contact" <${process.env.SMTP_USER}>`,
    to: toEmail,
    replyTo: email,
    subject: `[Portfolio] ${subject}`,
    text,
    html,
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ success: false, error: "Method not allowed." });
  }

  let body = {};
  try {
    body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
  } catch {
    return res.status(400).json({ success: false, error: "Invalid JSON request body." });
  }

  // Honeypot trap: bots filling hidden field receive silent 200 without sending email
  if (body.companyWebsite && String(body.companyWebsite).trim().length > 0) {
    return res.status(200).json({ success: true, message: "Received." });
  }

  const name = sanitize(body.name, 120);
  const email = sanitize(body.email, 160);
  const subject = sanitize(body.subject, 200);
  const message = sanitize(body.message, 4000);

  if (name.length < 2) {
    return res.status(400).json({ success: false, error: "Please enter your name (at least 2 characters)." });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ success: false, error: "Please enter a valid email address." });
  }
  if (subject.length < 3) {
    return res.status(400).json({ success: false, error: "Please enter a subject (at least 3 characters)." });
  }
  if (message.length < 10) {
    return res.status(400).json({ success: false, error: "Please enter a message (at least 10 characters)." });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || "ragamayi2001@gmail.com";
  const resendKey = process.env.RESEND_API_KEY;
  const hasSmtp = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

  if (!resendKey && !hasSmtp) {
    return res.status(503).json({
      success: false,
      configured: false,
      error:
        "Server email delivery is not configured yet (RESEND_API_KEY or SMTP environment variables are missing). Please use the direct email button to message ragamayi2001@gmail.com directly.",
    });
  }

  try {
    if (resendKey) {
      await sendWithResend({
        apiKey: resendKey,
        fromEmail: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
        toEmail,
        name,
        email,
        subject,
        message,
      });
    } else {
      await sendWithSmtp({ toEmail, name, email, subject, message });
    }

    return res.status(200).json({
      success: true,
      message: "Your message has been delivered to Pilli Ragamayi.",
    });
  } catch (error) {
    console.error("Contact delivery failed:", error);
    return res.status(500).json({
      success: false,
      error: "Email delivery failed on the server. Please use the direct email link instead.",
    });
  }
}
