import test from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { POST as createOrder } from '../api/create-order.js';
import { POST as verifyPayment } from '../api/verify-payment.js';
import { PRICING_TIERS, BOOKING_CHOICES } from '../src/data/workshopData.js';

process.env.VITE_RAZORPAY_KEY_ID = 'rzp_test_example';
process.env.RAZORPAY_KEY_SECRET = 'example-secret';

const post = (body) => new Request('http://localhost/', { method: 'POST', body: JSON.stringify(body) });
const booking = { name: 'Asha', whatsapp: '98765 43210', choice: 'full-day', slot: 'Art 10 AM to 12 PM, Craft 3 PM to 5 PM', tickets: 2 };

test('order amount comes from the server price list, in paise', async (t) => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async (_url, init) =>
    Response.json({ id: 'order_1', ...JSON.parse(init.body) }));
  const response = await createOrder(post({ ...booking, amount: 1, price: 1 }));
  assert.equal(response.status, 200);
  const order = await response.json();
  assert.equal(order.amount, 359800);
  assert.equal(order.notes.slot, booking.slot);
  assert.equal(fetchMock.mock.callCount(), 1);
});

test('invalid bookings never reach Razorpay', async (t) => {
  const fetchMock = t.mock.method(globalThis, 'fetch', async () => Response.json({}));
  for (const bad of [{ tickets: 0 }, { tickets: 1.5 }, { tickets: 11 }, { tickets: '2' }, { choice: 'x' }, { slot: undefined }, { slot: '10 AM to 12 PM' }, { name: ' ' }, { whatsapp: '123' }]) {
    assert.equal((await createOrder(post({ ...booking, ...bad }))).status, 400);
  }
  assert.equal((await createOrder(post(null))).status, 400);
  assert.equal(fetchMock.mock.callCount(), 0);
});

test('a Razorpay failure returns 502', async (t) => {
  t.mock.method(console, 'error', () => {});
  t.mock.method(globalThis, 'fetch', async () => new Response('no', { status: 401 }));
  assert.equal((await createOrder(post(booking))).status, 502);
});

test('only a correct signature verifies', async () => {
  const signature = createHmac('sha256', 'example-secret').update('order_1|pay_1').digest('hex');
  const status = async (body) => (await verifyPayment(post(body))).status;
  assert.equal(await status({ orderId: 'order_1', paymentId: 'pay_1', signature }), 200);
  assert.equal(await status({ orderId: 'order_2', paymentId: 'pay_1', signature }), 400);
  assert.equal(await status({ orderId: 'order_1', paymentId: 'pay_1', signature: 'zz' }), 400);
  assert.equal(await status(null), 400);
});

test('every page shows the price that is charged', () => {
  const pricingPage = readFileSync(new URL('../pricing.html', import.meta.url), 'utf8');
  for (const tier of PRICING_TIERS) {
    const choice = BOOKING_CHOICES.find((c) => c.value === tier.choiceValue);
    assert.equal(choice.price, tier.price);
    assert.ok(choice.label.includes(tier.priceDisplay));
    assert.ok(pricingPage.includes(`<td>${tier.title}</td>`));
    assert.match(pricingPage, new RegExp(`<td>${tier.title}</td>.*<td>${tier.priceDisplay}</td>`));
  }
});
