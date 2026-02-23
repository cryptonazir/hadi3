import type { ContactFormData, Lead } from "@/types";

/**
 * In-memory lead store (development only).
 *
 * Replace this with your database of choice in production:
 *   - Supabase / PostgreSQL
 *   - Firebase Firestore
 *   - Airtable API
 *   - Google Sheets API
 *   - Any CRM webhook (HubSpot, Pipedrive, etc.)
 */
const leads: Lead[] = [];

/** Generate a simple unique ID */
function generateId(): string {
  return `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

/** Save a new lead and return it */
export function saveLead(data: ContactFormData, source?: string): Lead {
  const lead: Lead = {
    id: generateId(),
    data,
    submittedAt: new Date().toISOString(),
    source,
    status: "new",
  };

  leads.push(lead);

  // Log to console so you can see submissions in the terminal
  console.log("\n━━━ NEW LEAD ━━━━━━━━━━━━━━━━━━━━━━");
  console.log(`  ID:      ${lead.id}`);
  console.log(`  Name:    ${lead.data.name}`);
  console.log(`  Phone:   ${lead.data.phone}`);
  console.log(`  Package: ${lead.data.package || "not specified"}`);
  console.log(`  Message: ${lead.data.message || "—"}`);
  console.log(`  Time:    ${lead.submittedAt}`);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  return lead;
}

/** Get all leads (for an admin dashboard later) */
export function getAllLeads(): Lead[] {
  return [...leads];
}

/** Get a single lead by ID */
export function getLeadById(id: string): Lead | undefined {
  return leads.find((l) => l.id === id);
}
