import { createHmac, timingSafeEqual } from 'node:crypto';

export async function POST(request) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) {
    console.error('RAZORPAY_KEY_SECRET is not set');
    return Response.json({ verified: false }, { status: 500 });
  }

  const body = await request.json().catch(() => null);
  const expected = createHmac('sha256', secret)
    .update(`${body?.orderId}|${body?.paymentId}`)
    .digest();
  const received = Buffer.from(String(body?.signature ?? ''), 'hex');
  const verified = received.length === expected.length && timingSafeEqual(received, expected);

  return Response.json({ verified }, { status: verified ? 200 : 400 });
}
