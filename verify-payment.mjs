import { createHmac, timingSafeEqual } from "node:crypto";
export default async (req) => {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (req.method !== "POST" || !secret) return Response.json({ ok: false }, { status: 400 });
  const b = await req.json().catch(() => ({}));
  const expected = createHmac("sha256", secret)
    .update(`${b.razorpay_order_id}|${b.razorpay_payment_id}`).digest("hex");
  const given = String(b.razorpay_signature || "");
  const ok = given.length === expected.length && timingSafeEqual(Buffer.from(given), Buffer.from(expected));
  return Response.json({ ok }, { status: ok ? 200 : 400 });
};
export const config = { path: "/api/verify-payment" };
