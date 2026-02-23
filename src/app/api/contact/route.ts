import { NextRequest, NextResponse } from "next/server";
import type { ContactFormData, ContactApiResponse } from "@/types";
import { validateContactForm } from "@/lib/validation";
import { saveLead } from "@/lib/leads";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as ContactFormData;

    // Validate
    const { valid, errors } = validateContactForm(body);
    if (!valid) {
      return NextResponse.json<ContactApiResponse>(
        {
          success: false,
          message: errors.map((e) => e.message).join(" "),
        },
        { status: 400 }
      );
    }

    // Save lead
    const source = req.headers.get("referer") || undefined;
    const lead = saveLead(body, source);

    // ─── Extend here ───
    // await sendToHubSpot(lead);
    // await sendSlackNotification(lead);
    // await sendConfirmationSMS(lead.data.phone);

    return NextResponse.json<ContactApiResponse>(
      {
        success: true,
        message: "Thanks! We'll call you within 24 hours.",
        leadId: lead.id,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json<ContactApiResponse>(
      {
        success: false,
        message: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
