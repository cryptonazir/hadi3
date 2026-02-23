/* ─────────────────────── Contact Form Types ─────────────────────── */

/** Shape of data submitted through the contact form */
export interface ContactFormData {
  name: string;
  phone: string;
  /** Optional: selected package from the pricing section */
  package?: PackageTier;
  /** Optional: free-text message */
  message?: string;
}

/** Available pricing tiers */
export type PackageTier =
  | "standard"
  | "deep-dive"
  | "go-to-market"
  | "not-sure";

/** A single lead stored after form submission */
export interface Lead {
  id: string;
  data: ContactFormData;
  /** ISO-8601 timestamp */
  submittedAt: string;
  /** UTM / referral source (auto-captured) */
  source?: string;
  status: LeadStatus;
}

/** Lifecycle of a lead inside the CRM / pipeline */
export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "proposal"
  | "won"
  | "lost";

/** Response returned by the /api/contact endpoint */
export interface ContactApiResponse {
  success: boolean;
  message: string;
  leadId?: string;
}

/* ─────────────────────── Validation ─────────────────────── */

export interface ValidationError {
  field: keyof ContactFormData;
  message: string;
}

/** Simple client-side validation result */
export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
}
