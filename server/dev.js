import "dotenv/config";
import express from "express";
import cors from "cors";
import { sendEnquiry, checkSmtpConfig } from "./sendEnquiry.js";
import { EnquiryError } from "./validateEnquiry.js";

const app = express();
const port = Number(process.env.API_PORT) || 3001;

app.use(cors());
app.use(express.json());

function handleEnquiryError(res, err) {
  console.error("Enquiry API error:", err);

  if (err instanceof EnquiryError) {
    const status = err.code === "SMTP_CONFIG" ? 503 : 500;
    return res.status(status).json({ error: err.message, code: err.code });
  }

  return res.status(500).json({ error: "Failed to send enquiry", code: "ENQUIRY_FAILED" });
}

app.post("/api/enquiry", async (req, res) => {
  try {
    await sendEnquiry(req.body);
    res.json({ success: true });
  } catch (err) {
    handleEnquiryError(res, err);
  }
});

app.listen(port, () => {
  const config = checkSmtpConfig();
  console.log(`Enquiry API running at http://localhost:${port}`);
  if (!config.ok) {
    console.warn(`SMTP warning: ${config.message}`);
  }
});
