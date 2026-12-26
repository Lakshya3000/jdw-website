// submit-enquiry: receives the contact form, validates it, SAVES it, then emails the business.
// Runs on Supabase Edge Functions (Deno). Secrets come from `supabase secrets set`, never from the frontend.
import { createClient } from "npm:@supabase/supabase-js@2";

// SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are provided automatically by Supabase.
const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const RESEND_FROM = Deno.env.get("RESEND_FROM");          // e.g. "JDW Website <enquiries@yourdomain.com>"
const BUSINESS_EMAIL = Deno.env.get("BUSINESS_EMAIL");    // where notifications are sent
const ALLOWED_ORIGINS = (Deno.env.get("ALLOWED_ORIGINS") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
const IP_SALT = Deno.env.get("RATE_LIMIT_SALT") ?? "jdw";

const MAX_ENQUIRIES_PER_HOUR = 5; // per visitor (hashed IP)

// CORS: only your own websites may call this function from a browser.
function corsHeaders(origin: string | null) {
  return {
    "Access-Control-Allow-Origin": origin && ALLOWED_ORIGINS.includes(origin) ? origin : "",
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function reply(body: unknown, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json" },
  });
}

// Same rules as the frontend, repeated here because the browser can be bypassed.
function validate(input: Record<string, unknown>) {
  const text = (key: string, max: number) => String(input[key] ?? "").trim().slice(0, max);
  const clean = {
    customer_name: text("customer_name", 100),
    phone: text("phone", 20),
    email: text("email", 150),
    company_name: text("company_name", 150),
    brand_name: text("brand_name", 100),
    product_name: text("product_name", 150),
    message: text("message", 1000),
  };
  const errors: string[] = [];
  const digits = clean.phone.replace(/\D/g, "");
  if (clean.customer_name.length < 2) errors.push("customer_name");
  if (!/^[0-9+\-()\s]+$/.test(clean.phone) || digits.length < 7 || digits.length > 15) errors.push("phone");
  if (clean.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean.email)) errors.push("email");
  return { clean, errors };
}

// One-way hash, so we can count requests per visitor without storing their IP.
async function hashIp(ip: string) {
  const bytes = new TextEncoder().encode(IP_SALT + ip);
  const hash = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(hash)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

// Customer text goes into an HTML email, so special characters must be escaped.
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

async function sendNotificationEmail(e: Record<string, string>) {
  if (!RESEND_API_KEY || !RESEND_FROM || !BUSINESS_EMAIL) throw new Error("Resend secrets are not configured");
  const rows = [["Name", e.customer_name], ["Phone", e.phone], ["Email", e.email], ["Company", e.company_name],
    ["Brand", e.brand_name], ["Product", e.product_name], ["Message", e.message]]
    .map(([label, value]) => `<p><strong>${label}:</strong> ${esc(value || "-")}</p>`).join("");
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: RESEND_FROM,
      to: [BUSINESS_EMAIL],
      reply_to: e.email || undefined,
      subject: `New website enquiry from ${e.customer_name}`,
      html: rows,
    }),
  });
  if (!response.ok) throw new Error(`Resend ${response.status}: ${await response.text()}`);
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: corsHeaders(origin) });
  if (req.method !== "POST") return reply({ error: "Method not allowed" }, 405, origin);

  // 1. Read and parse the body (with a size limit).
  const raw = await req.text();
  if (raw.length > 10_000) return reply({ error: "Request too large" }, 413, origin);
  let input: Record<string, unknown>;
  try { input = JSON.parse(raw); } catch { return reply({ error: "Invalid JSON" }, 400, origin); }

  // 2. Honeypot: bots fill the hidden "website" field. Pretend success, save nothing.
  if (String(input.website ?? "").trim() !== "") return reply({ success: true }, 200, origin);

  // 3. Validate.
  const { clean, errors } = validate(input);
  if (errors.length) return reply({ error: "Invalid fields", fields: errors }, 400, origin);

  // 4. Rate limit: count this visitor's enquiries in the last hour.
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const ipHash = await hashIp(ip);
  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count } = await supabase.from("enquiries").select("id", { count: "exact", head: true })
    .eq("ip_hash", ipHash).gte("created_at", since);
  if ((count ?? 0) >= MAX_ENQUIRIES_PER_HOUR) return reply({ error: "Too many enquiries. Please try later." }, 429, origin);

  // 5. SAVE FIRST. If this fails we tell the visitor; if the email fails later we do not.
  const { data: saved, error: insertError } = await supabase.from("enquiries")
    .insert({ ...clean, email: clean.email || null, company_name: clean.company_name || null,
      brand_name: clean.brand_name || null, product_name: clean.product_name || null,
      message: clean.message || null, ip_hash: ipHash })
    .select("id").single();
  if (insertError || !saved) {
    console.error("Insert failed:", insertError);
    return reply({ error: "Could not save enquiry" }, 500, origin);
  }

  // 6. Email AFTER saving. A failure is logged on the row and never loses the enquiry.
  try {
    await sendNotificationEmail(clean);
    await supabase.from("enquiries").update({ email_status: "sent" }).eq("id", saved.id);
  } catch (emailError) {
    console.error("Email failed for enquiry", saved.id, emailError);
    await supabase.from("enquiries")
      .update({ email_status: "failed", email_error: String(emailError).slice(0, 500) }).eq("id", saved.id);
  }

  return reply({ success: true }, 200, origin);
});
