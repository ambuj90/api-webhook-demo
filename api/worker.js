// Small read-only API for the demo shop. Runs on Cloudflare Workers.
// GET /payments  always answers with the same two test payments
// GET /report    answers 429 (slow down) for 4 seconds, then works for 4 seconds
const payments = [
  { id: 'pay_T7cQ2m', customer: 'Asha', amount: 499 },
  { id: 'pay_T8dK5v', customer: 'Ravi', amount: 1299 },
];
const json = (status, body, extra = {}) => new Response(JSON.stringify(body, null, 2), {
  status,
  headers: { 'content-type': 'application/json', 'access-control-allow-origin': '*', 'cache-control': 'no-store', ...extra },
});

export default {
  async fetch(request) {
    const { pathname } = new URL(request.url);
    if (request.method !== 'GET') return json(405, { error: 'Only GET works here' });
    const now = new Date();
    if (pathname === '/payments') return json(200, { checked_at: now.toISOString().slice(11, 19), new_payments: 0, payments });
    if (pathname === '/report') {
      return Math.floor(now / 1000) % 8 >= 4
        ? json(200, { ok: true, total: 1798 })
        : json(429, { error: 'Too many requests, slow down' }, { 'retry-after': '2' });
    }
    return json(404, { error: 'Try /payments or /report', shop: 'https://webhook.ambujsharma.com/shop/' });
  },
};
