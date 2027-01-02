---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 436854b0d7b537618257d44afb00997a07ca1e8c46937b60f8244568eb2525f4
title: Order Post-Processing Events in the UCP Order Lifecycle
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/ucp/ucp-order-post-processing-events.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3605a063ed40890fba56a8cf5e8913282793ab8649fa09f1056e73b67ebb8d0a
products:
  - B2C Commerce
---
# Order Post-Processing Events in the UCP Order Lifecycle

An agentic-commerce channel is an AI assistant such as Google Gemini that transacts through the
Universal Commerce Protocol (UCP). When a shopper places an order through that channel, the agent
platform keeps its own current-state copy of the order, which it can surface to the shopper. To keep
that copy accurate after checkout, B2C Commerce must tell the agent platform whenever the order
changes.

Most changes happen after the purchase, in your Order Management System (OMS): the order is shipped,
delivered, canceled, or returned. This guide explains how those order post-processing events drive
UCP order-lifecycle updates: how a shipment, cancellation, or return becomes a fresh, full-order
snapshot, carrying a cryptographic signature, delivered to the agent platform so the shopper always
sees an up-to-date order.

How those events reach B2C Commerce depends on which OMS manages the order. There are two models:

- **[Salesforce Order Management (Salesforce OMS)](https://help.salesforce.com/s/articleView?id=commerce.om_impl_self_provision.htm&type=5)**:
  B2C Commerce detects the changes and forwards them automatically. There is no separate integration
  to build. Model each delivery with a **Shipment** and its **ShipmentItem** records.
- **[A third-party OMS](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/connect-third-party-oms.md)**:
  your OMS **signals** each change to B2C Commerce, and your `retrieve` hook supplies the order data,
  including shipments, returns, and changes.

Which Salesforce OMS changes send an update is covered in
[UCP Order Updates from Salesforce Order Management](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-salesforce-oms-order-updates.md).
How B2C Commerce builds the UCP order in each update is covered in
[How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md).
To find out why an update didn't arrive, see [Troubleshooting UCP Order Updates](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-troubleshooting.md).

Whichever model you use, the outcome is identical: a full-order snapshot carrying a cryptographic
signature, delivered asynchronously to the agent platform.

**note:** **Applies to UCP orders.** These updates are sent only for orders that originated on an agentic-commerce (UCP) channel. Orders on other channels are unaffected.

## Key Concept: Every Update Is a Full-Order Snapshot

UCP requires each update to be a **complete, current-state snapshot of the order** — not an
incremental delta. For every post-processing event, B2C Commerce **re-fetches the whole order**,
**rebuilds the UCP order from it**, and **sends the entire order** to the agent platform. The event
is only a signal that something changed; the fulfillment events and the adjustments are derived from
the order data every time.

The UCP order has three kinds of entry, and the agent surface renders them differently:

| Entry kind                  | Where it lives               | Represents                   | Examples                                                                                     |
| --------------------------- | ---------------------------- | ---------------------------- | -------------------------------------------------------------------------------------------- |
| **Fulfillment expectation** | `fulfillment.expectations[]` | How the items are delivered  | One per delivery group or shipment, `method_type` `shipping`                                 |
| **Fulfillment event**       | `fulfillment.events[]`       | A delivery-state progression | `processing`, `shipped`, `in_transit`, `delivered`, `canceled`                               |
| **Adjustment**              | `adjustments[]`              | A money movement             | `cancellation`, `return`, `refund`, `delivery_charge_adjustment`, `return_fee`, `cancel_fee` |

Fulfillment events and adjustments are **append-only logs**: each update lists every entry to date;
earlier entries are never removed. Expectations are **not** a log. They are replaced with every
update: a shipment that the OMS creates can split a delivery that the shopper chose, and voided
shipments and canceled quantities drop out. The `fulfillment` object is always present on every
snapshot. How the expectations, the fulfillment history, and the adjustments are filled is described in
[How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md).

**note:** **Values on adjustments carry a sign (+/−).** For a cancellation, return, or refund, the money returned to the buyer and the units removed are **negative** — `totals[].amount` and `line_items[].quantity` are negative. Fulfillment-event quantities are always **non-negative** (goods delivered _to_ the buyer). The sign (+/−) is **intrinsic to the value**, not something the reader derives from the `type`.

## What the Platform Does vs. What You Do

| Concern                                                                                                                                                                                       | Salesforce OMS                                  | Third-party OMS                                                    |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | ------------------------------------------------------------------ |
| Detect that a UCP order was shipped, canceled, or returned                                                                                                                                    | **Platform** (automatic)                        | **You** (send a signal)                                            |
| Decide the event's type, values, and sign (+/−) convention                                                                                                                                    | **Platform** (derives them from the order data) | **Platform** (derives them from your `retrieve` hook's order data) |
| Re-fetch the full, current order — this becomes the snapshot                                                                                                                                  | **Platform** (from Salesforce OMS)              | **Platform** (via your retrieval hook)                             |
| Build the UCP entries (`fulfillment.events[]`, `adjustments[]`)                                                                                                                               | **Platform** (from the Salesforce OMS data)     | **Platform** (from `omsData` that your `retrieve` hook returns)    |
| Deliver a full-order snapshot with a cryptographic signature to the agent platform                                                                                                            | **Platform**                                    | **Platform**                                                       |
| Asynchronous delivery that doesn't block order operations                                                                                                                                     | **Platform**                                    | **Platform**                                                       |
| **Fulfillment operations** (ship, mark delivered, …) that produce fulfillment events                                                                                                          | **You** (fulfillment / operations)              | **You** (fulfillment / operations)                                 |
| **Adjustment actions** (cancel, return, refund) that produce adjustments — may be initiated by the **shopper** (self-service, including through the agent), a service rep, or your operations | **You, service rep, or shopper**                | **You, service rep, or shopper**                                   |

## Model A — Salesforce OMS (Automatic)

When your UCP orders are managed in Salesforce OMS, there is no separate integration to build. As you
ship, cancel, and process returns in Salesforce OMS, B2C Commerce detects each change and forwards it
to the agent platform automatically. Model each delivery with a **Shipment** and its **ShipmentItem**
records.

Which quantity changes send an update, how those events are batched, and what the update contains
when those shipment records are missing is covered in
[UCP Order Updates from Salesforce Order Management](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-salesforce-oms-order-updates.md).
The shipment and return examples on this page show the resulting snapshot entries.

### Example — Shipment (Salesforce OMS)

A fulfillment ships two of the order's lines together. Even though multiple items ship, this is one
action, so it produces a **single** UCP update — one `shipped` event listing all the shipped line
items:

```json
{
  "fulfillment": {
    "events": [
      {
        "type": "shipped",
        "occurred_at": "2026-01-15T10:30:00Z",
        "line_items": [
          { "id": "10uVF0000002fn4YAA", "quantity": 1 },
          { "id": "10uVF0000002fn5ZBB", "quantity": 2 }
        ]
      }
    ]
  }
}
```

This shipment ships three units across two lines but arrives as one webhook — not three, and not one
per line. The example shows only the new `shipped` entry. The full order, including the event `id` and
tracking, is described in
[How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md).

### Example — Return / Refund (Salesforce OMS)

A shopper returns two lines — one unit at $30.00 and two units at $20.00 each. The return is
reported in two steps.

When the return is requested, the update carries a `pending` `return` entry. It has no amount, because
no money has moved yet:

```json
{
  "id": "return-0Ra000000000001",
  "type": "return",
  "occurred_at": "2026-01-15T10:30:00Z",
  "status": "pending",
  "description": "Return requested",
  "line_items": [
    { "id": "10uVF0000002fn4YAA", "quantity": -1 },
    { "id": "10uVF0000002fn5ZBB", "quantity": -2 }
  ]
}
```

When the items are received and refunded, the next update still contains the request. It adds a
`completed` `return` entry (id `return-0Ra000000000001-completed`) that lists the received units
without an amount, and a `completed` `refund` entry with the money:

```json
{
  "id": "refund-802000000000001",
  "type": "refund",
  "occurred_at": "2026-01-18T14:00:00Z",
  "status": "completed",
  "description": "Refund",
  "line_items": [
    { "id": "10uVF0000002fn4YAA", "quantity": -1 },
    { "id": "10uVF0000002fn5ZBB", "quantity": -2 }
  ],
  "totals": [{ "type": "total", "amount": -7560 }]
}
```

Note the negative `amount` (`-7560`, that is, −$75.60 in cents: $70.00 for the items plus \$5.60 tax) and negative quantities — money and
units flowing back to the buyer. A refund or cancellation carries only a `total`, which includes the
tax. The order totals and line totals of the update stay as placed. A **cancellation** looks like the refund with `"type": "cancellation"`.
Items that the merchant rejects or that never arrive are reported as a `failed` entry. How returns and
changes map to `adjustments[]` is described in
[How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md#how-returns-and-changes-become-adjustments).

## Model B — Third-Party OMS (Signal Plus `retrieve` Hook)

When your UCP orders are managed by a **third-party OMS**, B2C Commerce cannot observe your OMS's
internal changes. Instead, your OMS **signals** B2C Commerce that an order changed. B2C Commerce then
calls your `retrieve` hook, builds the UCP order from the order data the hook returns, and delivers
the snapshot — carrying a cryptographic signature — to the agent platform.

The signal carries no order data. **Everything in the UCP order comes from your `retrieve` hook**:
the fulfillment events, the returns, and the cancellations. Unlike the Salesforce OMS model, B2C Commerce has no
other source for them, so the hook has to return the complete, current state every time.

**note:** **Your OMS must signal every change, whatever initiated it.** A cancellation or return may be initiated by the shopper (self-service through the storefront or the agent), a service rep, or your operations. When a shopper cancels or returns through B2C Commerce, the platform runs your **cancel / return order hook** against your OMS — but that hook only executes the operation; it does **not** by itself notify the agent platform. Your OMS is responsible for signaling the change so the UCP snapshot is updated.

### How to Signal a Change

There are two ways to send the signal. Both do the same.

**Option 1 — the OMS status events API.** Your OMS calls
`POST /organizations/{organizationId}/orders/{orderNo}/oms-status-events?siteId={siteId}` with an
empty body (`{}`) or no body. The API, its authorization, response codes, and the legacy event body
are documented in **[Connect a Third-Party Order Management System (OMS)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/connect-third-party-oms.md)**,
under _Push Status Updates to the Platform_, with the endpoint reference at
**[`createOmsStatusEvent`](https://developer.salesforce.com/docs/commerce/commerce-api/references/orders?meta=createOmsStatusEvent)**.

- The call returns `202 Accepted`. The order is looked up and translated asynchronously, so the `202`
  does not tell you the order was found.
- The endpoint is available only when your third-party OMS integration is **active for the site**
  (feature enabled and all order hooks registered); otherwise it returns **`409 Conflict`**.

**Option 2 — the Script API `OrderMgr.emitOmsStatusEvent(orderNo)`.** Custom code that runs on B2C
Commerce can send the signal itself, without an HTTP call. This is how a **B2C Commerce-only
solution** works, where the order data lives in B2C Commerce, for example in custom objects or order
attributes that your `retrieve` hook reads. A job, a controller, or a hook updates that data and then
signals the change:

```js
"use strict";
var OrderMgr = require("dw/order/OrderMgr");
var Transaction = require("dw/system/Transaction");

// 1. Update the data your retrieve hook reads, and commit it
Transaction.wrap(function () {
  // ... for example, record the new return in your custom object
});

// 2. Signal the change, outside of any transaction
OrderMgr.emitOmsStatusEvent(orderNo);
```

- Call it **after** the transaction has committed. It throws an `IllegalStateException` inside a
  transaction, or if there is no site context, as in a job that runs in the global context.
- `orderNo` is required and may not be longer than the maximum order number length.
- Like the API, it only sends the signal. The order is looked up and translated asynchronously.

### What Your `retrieve` Hook Returns

The hook returns the order document as described in
[How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md):

| For this                           | Return this in `omsData`                                                                    |
| ---------------------------------- | ------------------------------------------------------------------------------------------- |
| A shipment, and its delivery       | `shipments[]` with `shipment_items[]`, tracking, `created_date`, and `actual_delivery_date` |
| A return request                   | `returns[]` with `items[]`                                                                  |
| A cancellation, a refund, or a fee | `changes[]` with a `type` of `cancel`, `return`, `return_fee`, or `cancel_fee`              |

**note:** In the `retrieve` hook, set `omsData` on the order and on each line item. The JSON examples write that same object as `oms_data`. `omsData.shipments[].created_date`, `omsData.returns[].created_date`, and `omsData.changes[].created_date` are each a `Date`, from `getCreatedDate()`. A string makes the update fail. The JSON examples write dates as ISO-8601 strings, which is how a `Date` is shown here. Set a `Date` in the hook, not that string.

**Example.** A shopper returns one unit of `pli-001`, a pair of running shoes. They cost $37.00 and had
a $5.00 promotion on the item itself. The order also had a $10.00 order promotion, which is spread
across the lines of the order. The share of this unit is $2.00. The shopper paid $30.00 plus $3.00 tax
for the unit. Your OMS first reports the request. Your `retrieve` hook returns the order with its line
item and the `oms_data` (only the relevant fields are shown):

```json
{
  "product_items": [
    {
      "item_id": "pli-001",
      "product_id": "SKU-001",
      "quantity": 1,
      "base_price": 37.0,
      "price": 37.0,
      "price_after_item_discount": 32.0,
      "tax": 3.7,
      "oms_data": {
        "status": "return_initiated",
        "quantity_ordered": 1,
        "quantity_return_initiated": 1
      }
    }
  ],
  "oms_data": {
    "returns": [
      {
        "id": "ret-7788",
        "return_number": "R-7788",
        "status": "pending",
        "created_date": "2026-06-03T10:15:00Z",
        "items": [
          {
            "id": "ret-7788-1",
            "product_item_id": "pli-001",
            "quantity": 1,
            "quantity_received": 0,
            "quantity_rejected": 0,
            "reason": "Defective"
          }
        ]
      }
    ],
    "changes": []
  }
}
```

Then your OMS sends the signal. The UCP order contains one adjustment:

```json
"adjustments": [
  { "id": "return-ret-7788", "type": "return", "status": "pending",
    "occurred_at": "2026-06-03T10:15:00Z", "description": "Defective",
    "line_items": [ { "id": "pli-001", "quantity": -1 } ] }
]
```

When the item is received and refunded, your hook returns the same return with `status` `closed`,
`quantity_received` 1, and a `change_id`, plus the matching change. The line item now shows the
**current** amounts, which are 0 after the return:

```json
{
  "product_items": [
    {
      "item_id": "pli-001",
      "product_id": "SKU-001",
      "quantity": 0,
      "base_price": 37.0,
      "price": 0.0,
      "price_after_item_discount": 0.0,
      "tax": 0.0,
      "oms_data": { "status": "returned", "quantity_ordered": 1, "quantity_returned": 1 }
    }
  ],
  "oms_data": {
    "returns": [
      {
        "id": "ret-7788",
        "return_number": "R-7788",
        "status": "closed",
        "created_date": "2026-06-03T10:15:00Z",
        "items": [
          {
            "id": "ret-7788-1",
            "product_item_id": "pli-001",
            "quantity": 1,
            "quantity_received": 1,
            "quantity_rejected": 0,
            "reason": "Defective",
            "change_id": "chg-5501"
          }
        ]
      }
    ],
    "changes": [
      {
        "id": "chg-5501",
        "type": "return",
        "created_date": "2026-06-05T09:00:00Z",
        "product_item_id": "pli-001",
        "quantity": -1,
        "amount": -30.0,
        "tax_amount": -3.0,
        "item_discount_amount": -5.0,
        "item_discount_tax_amount": -0.5,
        "order_discount_amount": -2.0,
        "order_discount_tax_amount": -0.2,
        "reason": "Defective"
      }
    ]
  }
}
```

The `amount` of the change is the money that is actually refunded for the unit, without tax. It is the
final amount, including **all discounts**: 37.00 − 5.00 (item promotion) − 2.00 (prorated share of the
order promotion) = 30.00.

B2C Commerce uses the discount fields to compute the totals back to what they were at placement.
Provide **both** the item discount and the order discount, and provide them correctly. If one of them
is missing or wrong, the totals of the line and the order drift from their original values. Leave the
discount fields out only for an item without a discount.

The `quantity`, the amounts, and the tax of a return are negative, because they leave the order.

After the next signal, the UCP order contains the request, the `completed` return entry, **and** the refund:

```json
"adjustments": [
  { "id": "return-ret-7788", "type": "return", "status": "pending",
    "occurred_at": "2026-06-03T10:15:00Z", "description": "Defective",
    "line_items": [ { "id": "pli-001", "quantity": -1 } ] },
  { "id": "return-ret-7788-completed", "type": "return", "status": "completed",
    "occurred_at": "2026-06-03T10:15:00Z", "description": "Defective",
    "line_items": [ { "id": "pli-001", "quantity": -1 } ] },
  { "id": "refund-chg-5501", "type": "refund", "status": "completed",
    "occurred_at": "2026-06-05T09:00:00Z", "description": "Defective",
    "line_items": [ { "id": "pli-001", "quantity": -1 } ],
    "totals": [ { "type": "total", "amount": -3300 } ] }
]
```

In the same update, the line item of `pli-001` shows the line as it was placed. The return doesn't
change it: the item was delivered, so the line stays `fulfilled`. The example shows only the relevant
fields.

```json
"line_items": [
  { "id": "pli-001", "status": "fulfilled",
    "quantity": { "original": 1, "total": 1, "fulfilled": 1 },
    "totals": [ { "type": "subtotal", "amount": 3700 },
                { "type": "items_discount", "amount": -500 },
                { "type": "tax", "amount": 370 },
                { "type": "total", "amount": 3570 } ] }
]
```

The line shows the list price ($37.00) and only the $5.00 promotion on the item itself. The tax is the
tax on the list price: $3.00 plus $0.50 plus $0.20. The $2.00 share of the order promotion isn't on the
line, because an order promotion belongs to the order. The refund of the return is only in
`adjustments[]`.

Two rules follow from this:

- **Update the OMS data before you send the signal.** Otherwise the update shows the previous state.
- **Return the complete history every time.** An entry reaches the agent only if it is in the order
  document. A return or shipment the hook no longer returns disappears from the agent's view.

### Sending an Event with the Signal (Not Recommended)

The API also accepts a body with **one** `fulfillmentEvent` or `adjustment`. B2C Commerce then
appends it to the UCP order **in addition to** what your `retrieve` hook returns. This is **not
recommended**: if the hook also reports the step, the UCP order lists it twice, and you author values
and signs (+/−) yourself. Return everything from the `retrieve` hook and send a plain signal instead.

## What Arrives at the Agent Platform

Every update is one delivery containing the **full order**, with:

- the always-present **`fulfillment`** object (including any `events[]` such as `shipped`), and
- the **`adjustments[]`** log: all cancellations, returns, refunds, and fees to date. How those
  entries are built is described in
  [How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md).

Delivery is:

- **Signature-protected** — each webhook carries a cryptographic signature (HTTP Message
  Signatures, RFC 9421) so the agent platform can verify it came from B2C Commerce. Saving UCP
  settings in Business Manager generates the signing keys advertised on the [business profile](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md#security).
- **Asynchronous** — sending happens off to the side and never blocks or slows your order
  operations.

To mutate the payload immediately before signed delivery, implement
`sfcc.ucp.orderWebhook.v1.modifyEventPayload`. If that hook fails or returns a non-OK status, the
update isn't sent and isn't retried. See [Business Profile and Order Webhooks](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md#business-profile-and-order-webhooks) and [Troubleshooting UCP Order Updates](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-troubleshooting.md#failed-hooks).

### Where Updates Are Delivered

Starting with B2C Commerce release 27.1, each update goes to the platform that placed the order. A platform receives order updates only when its platform profile advertises the order capability (`dev.ucp.shopping.order`) and that capability specifies a `webhook_url`. B2C Commerce sends order updates to Google and TikTok Ads.

Meta's order capability doesn't specify a `webhook_url`, so B2C Commerce doesn't send updates for Meta orders.

## Related Reading

- [UCP Order Updates from Salesforce Order Management](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-salesforce-oms-order-updates.md): which Salesforce OMS quantity changes send a UCP update
- [How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md): how each update is assembled from the order document
- [Troubleshooting UCP Order Updates](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-troubleshooting.md): follow an update from the signal to the delivery
- [Configuration and Discovery](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-configuration.md): Business Manager UCP settings, OMS options, and signing keys
- [Implementation Considerations](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-implementation-considerations.md#business-profile-and-order-webhooks): order webhook hook, including `modifyEventPayload`
- [Connect a Third-Party Order Management System (OMS)](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/commerce-apps/connect-third-party-oms.md): building and registering the order hooks the third-party model depends on, and the `oms-status-events` API
- [UCP order specification](https://ucp.dev/latest/specification/order/)
