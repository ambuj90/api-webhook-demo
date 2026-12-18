# API vs Webhook demo (n8n)

Demo page and download: https://ambuj90.github.io/api-webhook-demo/

Files for the video "API vs Webhook, step by step in n8n". No real money and no real company data.

## What is inside

- `shop.js`: the yellow demo shop. It needs only Node.js, no packages.
- `workflows/webhook-orders.json`: the finished webhook workflow (secret check, duplicate check, save order).
- `workflows/call-an-api.json`: the API workflow with Retry On Fail.

## What the demo shows

| Request | First workflow | Safe workflow |
| --- | --- | --- |
| New payment | 1 order saved | 1 order saved |
| Same event again | Second order saved (wrong) | Stopped by Remove Duplicates |
| Fake payment, no secret | Saved as a real order (wrong) | 403, not let in |

## Run it on your computer

1. Install Node.js 24.
2. Start n8n: `npx n8n`, then open http://localhost:5678 and create your owner account.
3. In a second terminal, start the shop: `node shop.js`, then open http://localhost:4000

The best way to learn is to build both workflows yourself, as in the video. The JSON files are there to compare.

## Import the workflows

1. In n8n, create a data table named `orders` with three columns: `payment_id` (string), `customer` (string), `amount` (number).
2. Open a new workflow, click the three dots, choose Import, and pick a JSON file.
3. Open the Insert row node and select your `orders` table. Check that the three boxes are filled: `{{ $json.body.payment_id }}`, `{{ $json.body.customer }}`, `{{ $json.body.amount }}`.
4. Open the Webhook node, choose Header Auth, and create a credential. Name: `x-shop-secret`. Value: `demo-secret-123`.
5. Publish the workflow. In the shop, choose Production URL and press the buttons.

## If something does not work

- The shop shows 404: the Test URL works only while you press Listen. The Production URL works only after Publish.
- The shop shows 403 on a normal payment: the credential name or value is different.
- The shop shows 503: n8n is not running on http://localhost:5678.
- You use n8n Cloud: the cloud cannot open your localhost. The webhook part still works. Start the shop with your own address, for example on Mac or Linux: `N8N_URL=https://yourname.app.n8n.cloud node shop.js`

`demo-secret-123` is only for this demo. Use a long random secret in real work, and check the signature that your payment company sends.

Tested on n8n 2.50.15.

## Licence

MIT. Copyright (c) 2026 Ambuj Sharma. Website: https://ambujsharma.com
