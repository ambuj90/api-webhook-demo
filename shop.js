// Demo shop for the API vs webhook video. No real money, no real company.
// Run: node shop.js   then open http://localhost:4000
const http = require('http');
const N8N = process.env.N8N_URL || 'http://localhost:5678';
const SECRET = 'demo-secret-123';
const names = ['Advika', 'Advik', 'Zoya', 'Arjun'];
const payments = [
  { id: 'pay_101', customer: 'Asha', amount: 499 },
  { id: 'pay_102', customer: 'Ravi', amount: 1299 },
];
let calls = 0, reportCalls = 0, n = 0, lastEvent = null;

async function fire(path, event, withSecret) {
  const headers = { 'content-type': 'application/json' };
  if (withSecret) headers['x-shop-secret'] = SECRET;
  const r = await fetch(`${N8N}/${path}`, { method: 'POST', headers, body: JSON.stringify(event) });
  return r.status;
}

const page = `<!doctype html><meta charset=utf-8><title>Demo shop</title><style>
body{font:18px system-ui,sans-serif;margin:0;background:#fff8dc;color:#111}header{background:#ffd400;padding:18px 32px;font-size:26px;font-weight:800;border-bottom:5px solid #111}
main{padding:26px 32px}label{font-weight:700}select,button{font:700 18px system-ui;padding:12px 18px;border:3px solid #111;border-radius:6px;background:#fff;margin:0 8px 8px 0}button{background:#111;color:#fff;cursor:pointer}#fake{background:#c21f1f;border-color:#c21f1f}
table{width:100%;border-collapse:collapse;margin-top:18px;background:#fff;border:3px solid #111}td,th{text-align:left;padding:11px 14px;border-bottom:1px solid #ccc}b.ok{color:#0a7a3d}b.no{color:#c21f1f}</style>
<header>Demo shop: webhook sender</header><main><label>Send to <select id=p><option value=webhook-test/payment>Test URL (webhook-test)</option><option value=webhook/payment>Production URL (webhook)</option></select></label><br><br>
<button id=new>New payment</button><button id=again>Send same event again</button><button id=fake>Send fake payment (no secret)</button>
<table><thead><tr><th>Event</th><th>Customer</th><th>Amount</th><th>n8n answered</th></tr></thead><tbody id=log></tbody></table></main>
<script>for(const k of['new','again','fake'])document.getElementById(k).onclick=async()=>{const r=await(await fetch('/send?kind='+k+'&path='+document.getElementById('p').value,{method:'POST'})).json();const t=document.createElement('tr');t.innerHTML='<td>'+r.event.event_id+'</td><td>'+r.event.customer+'</td><td>Rs '+r.event.amount+'</td><td><b class='+(r.status<300?'ok':'no')+'>'+r.status+'</b></td>';document.getElementById('log').append(t)}</script>`;

http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  const send = (code, body, h = {}) => { res.writeHead(code, { 'content-type': 'application/json', ...h }); res.end(JSON.stringify(body)); };
  if (url.pathname === '/') { res.writeHead(200, { 'content-type': 'text/html' }); return res.end(page); }
  if (url.pathname === '/payments') { calls++; return send(200, { call_number: calls, new_payments: 0, payments }); }
  // Says 429 twice, then works: like a real API with a rate limit.
  if (url.pathname === '/report') { reportCalls++; return reportCalls % 3 === 0 ? send(200, { ok: true, total: 1798 }) : send(429, { error: 'Too many requests, slow down' }, { 'retry-after': '2' }); }
  if (url.pathname === '/reset') { calls = reportCalls = n = 0; lastEvent = null; return send(200, { ok: true }); }
  if (url.pathname === '/send' && req.method === 'POST') {
    const kind = url.searchParams.get('kind'), path = url.searchParams.get('path');
    if (kind === 'new' || !lastEvent) { lastEvent = { event_id: 'evt_' + (9001 + Math.floor(Date.now() / 1000) % 1000), type: 'payment.paid', payment_id: 'pay_' + (103 + n), customer: names[n % 4], amount: [899, 1499, 349, 2100][n % 4] }; n++; }
    const event = kind === 'fake' ? { event_id: 'evt_0000', type: 'payment.paid', payment_id: 'pay_999', customer: 'Not a customer', amount: 49999 } : lastEvent;
    try { return send(200, { status: await fire(path, event, kind !== 'fake'), event }); } catch (e) { return send(200, { status: 503, event }); }
  }
  send(404, { error: 'Not found' });
}).listen(4000, () => console.log('Demo shop: http://localhost:4000'));
