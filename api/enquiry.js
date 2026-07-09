import { sendEnquiry } from "../server/sendEnquiry.js";
import { EnquiryError } from "../server/validateEnquiry.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    await sendEnquiry(req.body);
    return res.status(200).json({ success: true });
  } catch (err) {
    console.error("Enquiry API error:", err);

    if (err instanceof EnquiryError) {
      const status = err.code === "SMTP_CONFIG" ? 503 : 500;
      return res.status(status).json({ error: err.message, code: err.code });
    }

    return res.status(500).json({ error: "Failed to send enquiry", code: "ENQUIRY_FAILED" });
  }
}
