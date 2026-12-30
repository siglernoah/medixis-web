/**
 * Cloudflare Pages Function: POST /api/quote
 *
 * Receives the quote request form, checks it, and emails it to the Medixis inbox using
 * Cloudflare Email Routing. Nothing is stored. No secrets live in this file.
 *
 * Cloudflare setup (dashboard):
 *   1. Email Routing enabled on medixisgroup.com, with contact@medixisgroup.com as a verified destination.
 *   2. Pages project > Settings > Bindings: add a "Send email" binding named QUOTE_EMAIL
 *      (allowed destination: contact@medixisgroup.com).
 *   3. Variables: QUOTE_TO = contact@medixisgroup.com, QUOTE_FROM = quotes@medixisgroup.com
 *   4. Optional spam check: create a Turnstile widget, put its site key in src/lib/site.ts
 *      (turnstileSiteKey) and its secret in an encrypted variable TURNSTILE_SECRET.
 */
import { EmailMessage } from "cloudflare:email";

const REQUIRED = {
  name: "Please tell us your name.",
  organisation: "Please tell us your clinic or hospital.",
  email: "Please enter a valid email address.",
  country: "Please tell us your country.",
  category: "Please choose a category.",
  details: "Please describe what you need (at least a few words).",
  timeline: "Please choose a timeline.",
};
const FIELDS = ["name", "organisation", "email", "phone", "country", "city", "category", "details", "timeline", "financing"];
const LABELS = { name: "Name", organisation: "Clinic or hospital", email: "Email", phone: "Phone or WhatsApp", country: "Country", city: "City", category: "Category", details: "What they need", timeline: "Timeline", financing: "Financing documents" };
const MAX = 4000;
const MIN_FILL_MS = 3000;

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

const clean = (v) => String(v ?? "").replace(/\r/g, "").trim().slice(0, MAX);
const oneLine = (v) => clean(v).replace(/[\n\t]+/g, " ").slice(0, 200);
const b64 = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/.{76}/g, "$&\r\n");
const header = (s) => `=?UTF-8?B?${btoa(String.fromCharCode(...new TextEncoder().encode(s)))}?=`;

export async function onRequestPost({ request, env }) {
  let data;
  try {
    const type = request.headers.get("content-type") || "";
    data = type.includes("application/json") ? await request.json() : Object.fromEntries(await request.formData());
  } catch {
    return json({ ok: false, error: "Invalid request" }, 400);
  }

  // Spam: honeypot filled, or submitted faster than a person could. Pretend success so bots learn nothing.
  if (clean(data.website) || Number(data.elapsed || 0) < MIN_FILL_MS) return json({ ok: true });

  const v = Object.fromEntries(FIELDS.map((k) => [k, k === "details" ? clean(data[k]) : oneLine(data[k])]));
  const errors = {};
  for (const [k, msg] of Object.entries(REQUIRED)) if (!v[k]) errors[k] = msg;
  if (v.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email)) errors.email = REQUIRED.email;
  if (v.details && v.details.length < 10) errors.details = REQUIRED.details;
  if (Object.keys(errors).length) return json({ ok: false, errors }, 400);

  if (env.TURNSTILE_SECRET) {
    const form = new FormData();
    form.append("secret", env.TURNSTILE_SECRET);
    form.append("response", clean(data["cf-turnstile-response"]));
    const ip = request.headers.get("CF-Connecting-IP");
    if (ip) form.append("remoteip", ip);
    const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form }).then((r) => r.json()).catch(() => ({}));
    if (!check.success) return json({ ok: false, error: "Spam check failed" }, 403);
  }

  if (!env.QUOTE_EMAIL || !env.QUOTE_TO || !env.QUOTE_FROM) return json({ ok: false, error: "Email delivery is not configured" }, 503);

  const subject = `Quote request: ${v.category} – ${v.organisation}`;
  const text = [
    "New quote request from medixisgroup.com",
    "",
    ...FIELDS.filter((k) => v[k]).map((k) => (k === "details" ? `${LABELS[k]}:\n${v[k]}\n` : `${LABELS[k]}: ${v[k]}`)),
    "",
    `Sent: ${new Date().toISOString()}`,
    "Reply to this email to answer the clinic directly.",
  ].join("\n");
  const raw = [
    `From: ${header("Medixis website")} <${env.QUOTE_FROM}>`,
    `To: <${env.QUOTE_TO}>`,
    `Reply-To: ${header(v.name)} <${v.email}>`,
    `Subject: ${header(subject)}`,
    `Date: ${new Date().toUTCString()}`,
    `Message-ID: <${crypto.randomUUID()}@medixisgroup.com>`,
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    b64(text),
  ].join("\r\n");

  try {
    await env.QUOTE_EMAIL.send(new EmailMessage(env.QUOTE_FROM, env.QUOTE_TO, raw));
  } catch (e) {
    console.error("quote email failed", e && e.message);
    return json({ ok: false, error: "Could not send" }, 502);
  }
  return json({ ok: true });
}

export const onRequest = () => json({ ok: false, error: "Method not allowed" }, 405);
