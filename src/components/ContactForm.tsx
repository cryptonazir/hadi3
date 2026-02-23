"use client";

import { useState, type FormEvent } from "react";
import type {
  ContactFormData,
  ContactApiResponse,
  PackageTier,
} from "@/types";
import { validateContactForm } from "@/lib/validation";

const packageOptions: { value: PackageTier; label: string }[] = [
  { value: "not-sure", label: "Not sure yet" },
  { value: "standard", label: "Standard Validation — $1,900" },
  { value: "deep-dive", label: "Deep-Dive — $3,500" },
  { value: "go-to-market", label: "Go-To-Market — $5,000+" },
];

export default function ContactForm() {
  const [form, setForm] = useState<ContactFormData>({
    name: "",
    phone: "",
    package: "not-sure",
    message: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [responseMsg, setResponseMsg] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    // Client-side validation
    const { valid, errors } = validateContactForm(form);
    if (!valid) {
      const mapped: Record<string, string> = {};
      errors.forEach((err) => (mapped[err.field] = err.message));
      setFieldErrors(mapped);
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data: ContactApiResponse = await res.json();

      if (data.success) {
        setStatus("success");
        setResponseMsg(data.message);
        setForm({ name: "", phone: "", package: "not-sure", message: "" });
      } else {
        setStatus("error");
        setResponseMsg(data.message);
      }
    } catch {
      setStatus("error");
      setResponseMsg("Network error. Please try again.");
    }
  }

  /* ── Success state ── */
  if (status === "success") {
    return (
      <div className="bg-surface border border-accent/30 rounded-2xl p-8 md:p-12 text-center">
        <div className="text-5xl mb-4">✅</div>
        <h3 className="text-2xl font-bold mb-2">You&apos;re in!</h3>
        <p className="text-muted">{responseMsg}</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm text-accent hover:text-accent-light underline underline-offset-4 transition-colors"
        >
          Submit another request
        </button>
      </div>
    );
  }

  /* ── Form ── */
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-surface border border-border rounded-2xl p-8 md:p-12 space-y-6"
    >
      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Your Name <span className="text-accent">*</span>
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="John Doe"
          className={`w-full bg-background border rounded-xl px-4 py-3 text-foreground placeholder-muted/50 outline-none transition-colors focus:border-accent ${
            fieldErrors.name ? "border-red-500" : "border-border"
          }`}
        />
        {fieldErrors.name && (
          <p className="text-red-400 text-sm mt-1">{fieldErrors.name}</p>
        )}
      </div>

      {/* Phone */}
      <div>
        <label
          htmlFor="phone"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Phone Number <span className="text-accent">*</span>
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="+1 (555) 123-4567"
          className={`w-full bg-background border rounded-xl px-4 py-3 text-foreground placeholder-muted/50 outline-none transition-colors focus:border-accent ${
            fieldErrors.phone ? "border-red-500" : "border-border"
          }`}
        />
        {fieldErrors.phone && (
          <p className="text-red-400 text-sm mt-1">{fieldErrors.phone}</p>
        )}
      </div>

      {/* Package selector */}
      <div>
        <label
          htmlFor="package"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Interested In
        </label>
        <select
          id="package"
          name="package"
          value={form.package}
          onChange={handleChange}
          className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground outline-none transition-colors focus:border-accent appearance-none cursor-pointer"
        >
          {packageOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Message (optional) */}
      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-foreground mb-2"
        >
          Tell us about your idea{" "}
          <span className="text-muted font-normal">(optional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={3}
          placeholder="Briefly describe your product idea..."
          className="w-full bg-background border border-border rounded-xl px-4 py-3 text-foreground placeholder-muted/50 outline-none transition-colors focus:border-accent resize-none"
        />
      </div>

      {/* Error message */}
      {status === "error" && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl px-4 py-3 text-red-400 text-sm">
          {responseMsg}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-accent hover:bg-accent-light disabled:bg-accent/60 text-background font-bold py-4 rounded-xl text-base transition-all hover:scale-[1.02] disabled:hover:scale-100 disabled:cursor-not-allowed"
      >
        {status === "submitting" ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Sending...
          </span>
        ) : (
          "Get My Free Validation Call →"
        )}
      </button>

      <p className="text-xs text-muted/60 text-center">
        We&apos;ll call you within 24 hours. No spam, ever.
      </p>
    </form>
  );
}
