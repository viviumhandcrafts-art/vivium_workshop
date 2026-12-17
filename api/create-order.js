import { BOOKING_CHOICES } from '../src/data/workshopData.js';

export async function POST(request) {
  const body = await request.json().catch(() => null);
  const name = String(body?.name ?? '').trim();
  const whatsapp = String(body?.whatsapp ?? '').replace(/\D/g, '');
  const tickets = body?.tickets;
  const choice = BOOKING_CHOICES.find((c) => c.value === body?.choice);

  if (
    !name || name.length > 100 ||
    whatsapp.length < 10 || whatsapp.length > 15 ||
    !Number.isInteger(tickets) || tickets < 1 || tickets > 10 ||
    !choice?.slots.includes(body.slot)
  ) {
    return Response.json({ error: 'Please check your booking details.' }, { status: 400 });
  }

  const { VITE_RAZORPAY_KEY_ID: keyId, RAZORPAY_KEY_SECRET: secret } = process.env;
  try {
    const response = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${Buffer.from(`${keyId}:${secret}`).toString('base64')}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: choice.price * tickets * 100, // paise
        currency: 'INR',
        // The Razorpay Dashboard is the only booking record, so the details go in the notes.
        notes: { name, whatsapp, ticket: choice.label, slot: body.slot, quantity: String(tickets) },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Razorpay ${response.status}: ${await response.text()}`);
    const { id, amount, currency, notes } = await response.json();
    return Response.json({ id, amount, currency, notes });
  } catch (error) {
    console.error('Order creation failed', error);
    return Response.json({ error: 'Could not start the payment.' }, { status: 502 });
  }
}
