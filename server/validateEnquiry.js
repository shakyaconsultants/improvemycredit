export function validateEnquiry(data) {
  const { full_name, mobile, email } = data ?? {};

  if (!full_name?.trim()) {
    throw new Error("Full name is required");
  }
  if (!mobile?.trim()) {
    throw new Error("Mobile number is required");
  }
  if (!email?.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("A valid email address is required");
  }

  return {
    full_name: full_name.trim(),
    mobile: mobile.trim(),
    email: email.trim().toLowerCase(),
    total_debt: data.total_debt?.trim() || "Not specified",
    num_creditors: data.num_creditors?.trim() || "Not specified",
    property_status: data.property_status?.trim() || "Not specified",
  };
}

export class EnquiryError extends Error {
  constructor(message, code = "ENQUIRY_FAILED") {
    super(message);
    this.name = "EnquiryError";
    this.code = code;
  }
}

export function mapSmtpError(err) {
  if (err instanceof EnquiryError) {
    return err;
  }

  if (err.code === "EAUTH") {
    return new EnquiryError(
      "SMTP login failed. Use a Gmail App Password (not your normal password) in SMTP_PASS.",
      "SMTP_AUTH"
    );
  }

  if (err.code === "ESOCKET" && /self-signed certificate/i.test(err.message)) {
    return new EnquiryError(
      "SMTP TLS certificate error. Set SMTP_TLS_REJECT_UNAUTHORIZED=false in .env for local dev, or run the API with NODE_OPTIONS=--use-system-ca.",
      "SMTP_TLS"
    );
  }

  if (err.message?.includes("SMTP is not configured")) {
    return new EnquiryError(err.message, "SMTP_CONFIG");
  }

  return new EnquiryError("Failed to send enquiry", "ENQUIRY_FAILED");
}
