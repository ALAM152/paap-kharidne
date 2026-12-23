export default async (req) => {
  const { RAZORPAY_KEY_ID: id, RAZORPAY_KEY_SECRET: secret } = process.env;
  if (req.method !== "POST") return Response.json({ error: "POST only" }, { status: 405 });
  if (!id || !secret) return Response.json({ error: "Payment abhi setup nahi hai." }, { status: 500 });
  const { amount } = await req.json().catch(() => ({}));
  if (!Number.isInteger(amount) || amount < 1 || amount > 100000)
    return Response.json({ error: "₹1 se ₹1,00,000 tak ki poori rakam likhein." }, { status: 400 });
  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Basic " + btoa(`${id}:${secret}`) },
    body: JSON.stringify({ amount: amount * 100, currency: "INR" })
  });
  if (!res.ok) return Response.json({ error: "Order nahi ban paya." }, { status: 502 });
  const order = await res.json();
  return Response.json({ key: id, orderId: order.id, amount: order.amount });
};
export const config = { path: "/api/create-order" };
