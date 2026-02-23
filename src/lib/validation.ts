import type { ContactFormData, ValidationResult } from "@/types";

/**
 * Validates contact form data on client & server side.
 */
export function validateContactForm(
  data: ContactFormData
): ValidationResult {
  const errors: ValidationResult["errors"] = [];

  // ── Name ──
  const name = data.name.trim();
  if (!name) {
    errors.push({ field: "name", message: "Name is required." });
  } else if (name.length < 2) {
    errors.push({
      field: "name",
      message: "Name must be at least 2 characters.",
    });
  } else if (name.length > 100) {
    errors.push({
      field: "name",
      message: "Name must be under 100 characters.",
    });
  }

  // ── Phone ──
  const phone = data.phone.replace(/[\s\-().]/g, "");
  if (!phone) {
    errors.push({ field: "phone", message: "Phone number is required." });
  } else if (!/^\+?\d{7,15}$/.test(phone)) {
    errors.push({
      field: "phone",
      message: "Enter a valid phone number (7-15 digits).",
    });
  }

  return { valid: errors.length === 0, errors };
}
