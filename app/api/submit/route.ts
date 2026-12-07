import { NextResponse } from "next/server";

export const runtime = "edge";

const PHONE_RE = /^(?:\+?88)?01[3-9]\d{8}$/;
const BUSINESS_TYPES = new Set(["grocery", "pharmacy", "wholesale", "hardware", "fashion", "agro-auto", "other"]);
const PAIN_POINTS = new Set(["customer_dues", "supplier_ledger", "stock_barcode", "cash_flow", "billing", "other"]);

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  const field = (value: unknown) => typeof value === "string" ? value.trim() : "";
  const name = field(body.name);
  const businessName = field(body.businessName);
  const businessType = field(body.businessType);
  const phone = field(body.phone);
  const painPoint = field(body.painPoint);

  if (!name || !businessName || !businessType || !phone || !painPoint) {
    return NextResponse.json({ ok: false, message: "Name, business name, category, phone, and primary challenge are required." }, { status: 422 });
  }
  if (!BUSINESS_TYPES.has(businessType)) {
    return NextResponse.json({ ok: false, message: "Invalid business category." }, { status: 422 });
  }
  if (!PAIN_POINTS.has(painPoint)) {
    return NextResponse.json({ ok: false, message: "Invalid primary challenge." }, { status: 422 });
  }
  if (!PHONE_RE.test(phone)) {
    return NextResponse.json({ ok: false, message: "Invalid phone number." }, { status: 422 });
  }

  const scriptUrl = process.env.GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    return NextResponse.json({ ok: false, message: "Google Sheets integration is not configured." }, { status: 500 });
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(scriptUrl);
  } catch {
    return NextResponse.json({ ok: false, message: "Google Sheets integration is misconfigured." }, { status: 500 });
  }
  if (parsedUrl.protocol !== "https:" || parsedUrl.hostname !== "script.google.com") {
    return NextResponse.json({ ok: false, message: "Google Sheets integration is misconfigured." }, { status: 500 });
  }

  let response: Response;
  try {
    response = await fetch(parsedUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, businessName, businessType, phone, painPoint }),
    });
  } catch (error) {
    console.error("Google Sheets submission failed:", error);
    return NextResponse.json({ ok: false, message: "Could not submit your details. Please try again." }, { status: 502 });
  }

  let result: unknown;
  try {
    result = await response.json();
  } catch (error) {
    console.error("Google Sheets integration returned invalid JSON:", error);
    return NextResponse.json({ ok: false, message: "Could not submit your details. Please try again." }, { status: 502 });
  }
  if (!response.ok || !result || typeof result !== "object" || !("result" in result) || result.result !== "success") {
    console.error("Google Sheets integration rejected the submission.");
    return NextResponse.json({ ok: false, message: "Could not submit your details. Please try again." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
