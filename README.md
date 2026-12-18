# Your first automation in n8n

A customer places an order, n8n saves it in a table, and a thank-you message goes back. Three boxes, no code.

- Live test shop: https://webhook.ambujsharma.com/shop/
- All 8 steps: https://webhook.ambujsharma.com

## What is inside

- `docs/shop/index.html`: the test shop. One page, no packages. Orders go straight from the browser to your n8n. Nothing is sold and no payment is taken.
- `workflows/first-automation.json`: the finished workflow (Webhook, Insert row, Respond to Webhook).

## Import the workflow

1. In n8n, make a data table named `orders` with three columns: `customer` (string), `product` (string), `amount` (number).
2. Open a new workflow, click the three dots, choose Import, and pick `first-automation.json`.
3. Open the Insert row node and select your `orders` table. Check the three boxes: `{{ $json.body.customer }}`, `{{ $json.body.product }}`, `{{ $json.body.amount }}`.
4. Open the Webhook node, choose Header Auth, and create a credential. Name: `x-shop-secret`. Value: a long secret. Type the same secret in the shop.
5. Publish the workflow, paste the Production URL in the shop, and press Pay.

## If something does not work

- **404**: press Listen again for the Test URL, or publish for the Production URL.
- **403**: the secret in the shop and in n8n is not the same.
- **No answer**: n8n is not open, or Chrome was not allowed to reach your local network. Use Chrome on the same computer as n8n.

For real payments, also follow the webhook guide of your payment company. Tested on n8n 2.50.15.

## Licence

MIT. Copyright (c) 2026 Ambuj Sharma. Website: https://ambujsharma.com
