# API vs Webhook: live test shop and n8n workflows

- Live shop: https://webhook.ambujsharma.com/shop/
- How it works: https://webhook.ambujsharma.com

Paste your n8n webhook URL in the shop, press Pay, and a payment event arrives in your own workflow. Nothing is sold and no payment is taken.

## What you can test

| Request | First workflow | Safe workflow |
| --- | --- | --- |
| Pay | 1 order saved | 1 order saved |
| Resend the same event | Second order saved (wrong) | Stopped by Remove Duplicates |
| Fake payment, no secret | Saved as a real order (wrong) | 403, not let in |

## What is inside

- `docs/shop/index.html`: the shop. One page, no packages. Events go straight from the browser to your n8n.
- `api/worker.js`: a small API for the HTTP Request part, running at https://shop-api.ambujsharma.com (`/payments` and `/report`).
- `workflows/webhook-orders.json`: the finished webhook workflow.
- `workflows/call-an-api.json`: an API call with Retry On Fail.

## Import the workflows

1. In n8n, create a data table named `orders` with three columns: `payment_id` (string), `customer` (string), `amount` (number).
2. Open a new workflow, click the three dots, choose Import, and pick a JSON file.
3. Open the Insert row node and select your `orders` table. Check the three boxes: `{{ $json.body.payment_id }}`, `{{ $json.body.customer }}`, `{{ $json.body.amount }}`.
4. Open the Webhook node, choose Header Auth, and create a credential. Name: `x-shop-secret`. Value: any secret. Type the same secret in the shop.
5. Publish the workflow, paste the Production URL in the shop, and press Pay.

## If something does not work

- **404**: the Test URL works only while you press Listen. The Production URL works only after Publish.
- **403 on a normal payment**: the secret in the shop and in n8n are not the same.
- **No answer**: n8n is not running, or Chrome was not allowed to reach your local network. Use Chrome on the same computer as n8n.

With a real payment company, check the signature that they send. Tested on n8n 2.50.15.

## Licence

MIT. Copyright (c) 2026 Ambuj Sharma. Website: https://ambujsharma.com
