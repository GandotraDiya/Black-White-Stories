const twilio = require('twilio');

const isConfigured =
  process.env.TWILIO_ACCOUNT_SID &&
  process.env.TWILIO_AUTH_TOKEN &&
  process.env.TWILIO_WHATSAPP_TO;

const client = isConfigured
  ? twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN)
  : null;

// Sandbox sender — switch to your approved number in production
const FROM = 'whatsapp:+14155238886';

async function sendInquiryNotification({ name, phone, email, event_type, event_date, message }) {
  if (!client) {
    console.warn('[Twilio] Skipped — credentials not set in .env');
    return;
  }

  const body =
    `📸 *New Inquiry — Black & White Stories*\n\n` +
    `*Name:* ${name}\n` +
    `*Phone:* ${phone}\n` +
    `*Email:* ${email}\n` +
    `*Event Type:* ${event_type}\n` +
    `*Event Date:* ${event_date}\n\n` +
    `*Message:*\n${message}`;

  try {
    await client.messages.create({
      from: FROM,
      to: process.env.TWILIO_WHATSAPP_TO,
      body,
    });
    console.log('[Twilio] WhatsApp notification sent');
  } catch (err) {
    console.error('[Twilio] Failed to send notification:', err.message);
  }
}

module.exports = { sendInquiryNotification };
