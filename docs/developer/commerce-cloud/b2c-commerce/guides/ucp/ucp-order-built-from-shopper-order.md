---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd3b683024d4eac14aca0c423dbb2f97ff0a0cb0a8cf9d56c9936994f1469b1b
title: How the UCP Order Is Built from the Shopper Order Document
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/ucp/ucp-order-built-from-shopper-order.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfa101ab80f7dcccbf3ce79c41528f6a50507fa676cf852f03382c107b560238
products:
  - B2C Commerce
---
# How the UCP Order Is Built from the Shopper Order Document

## Why the UCP Order Is Built from the Shopper Order

When a shopper places an order through an agentic-commerce channel such as Google Gemini, B2C
Commerce creates the order and sends the first update to the agent platform. From then on, your Order
Management System (OMS) is the **system of record**: fulfillment, shipping, delivery, cancellation, and returns happen there.
The agent platform keeps its own **copy** of the order to show to the shopper.

B2C Commerce keeps that copy current. Whenever the order changes in your OMS, B2C Commerce takes the
order data from your OMS, turns it into the format the agent platform expects, and delivers it
as a complete UCP order carrying a cryptographic signature. Your OMS integration only connects to
B2C Commerce. Everything that's specific to the agent platform is handled for you.

How post-processing events reach B2C Commerce, from Salesforce OMS or from a third-party OMS, is
described in [Order Post-Processing Events in the UCP Order Lifecycle](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md).
This page explains what goes into the UCP order of each update.

UCP requires each update to contain the **complete, current state of the order**, not an
incremental delta. It contains what was bought, at what price, where it ships, and the order's full
history so far. The agent platform **replaces** its copy with each update it receives, so anything
the update leaves out is also missing from what the shopper sees. As your OMS processes the order,
the UCP order **grows** by every new step: fulfillment events for shipments and deliveries, and
adjustments for cancellations, returns, refunds, and fees.

This has three consequences for how B2C Commerce builds the payload:

1. **The UCP order is rebuilt for every update.** B2C Commerce doesn't store a UCP version of the
   order or patch a previous payload. For each post-processing event, it builds a fresh UCP order
   from the current state of the order.

   **note:** **Third-party OMS.** B2C Commerce never stores a history of the events your third-party OMS sends to `oms-status-events`. The order document that your `retrieve` hook returns is the **source of truth** for each UCP order. Any step that belongs in the agent's view of the order, now or in a later update, must be part of that order document.

2. **The current state lives in the shopper order document.** The shopper order document is the
   order shape that Shopper Orders API returns: line items, prices, delivery groups (`order.shipments[]`),
   totals, and the live order-management data under `omsData`: the physical shipments
   (`omsData.shipments[]`), the returns (`omsData.returns[]`), and the changes such as cancellations,
   completed returns, and fees (`omsData.changes[]`). Building the UCP order from this one shape keeps the payload
   identical regardless of which system manages the order.

   With **Salesforce OMS**, B2C Commerce fetches the order data automatically, including all the data
   this page describes. There is no `retrieve` hook to build. Model each delivery with a **Shipment**
   and its **ShipmentItem** records so that document includes fulfillment data. See
   [Fulfillment Data Mapping](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-salesforce-oms-order-updates.md#fulfillment-data-mapping).
   With a **third-party OMS**, your `retrieve` hook (`sfcc.app.oms.order.retrieve`) supplies this data.

   **important:** **Third-party OMS.** When your `retrieve` hook builds the order document, the OMS data it adds (`omsData`) must reuse the IDs that are already populated in the order, such as `order_no`, `product_items[].item_id`, and `order.shipments[].shipment_id`. For example, each `omsData.shipments[].shipment_items[].product_item_id` must match an existing `product_items[].item_id`. This keeps the order graph consistent. If the IDs don't match, fulfillment events and quantities can't be linked to the order's line items.

   The same applies to **returns and cancellations**. The order document carries them in
   `omsData.returns[]` and `omsData.changes[]`, and B2C Commerce builds the complete `adjustments[]`
   log from them for every update, the same way it builds the fulfillment events from
   `omsData.shipments[]`. Every update therefore contains all adjustments to date, not only the
   latest one. This applies to both Salesforce OMS and a third-party OMS.

3. **An update is only a signal.** With **Salesforce OMS**, the integration is automatic: B2C
   Commerce receives an event when specific updates happen in Salesforce OMS. With a **third-party OMS**,
   your OMS calls the `oms-status-events` API to tell B2C Commerce that new order data is available.
   Code that runs on B2C Commerce, such as a job or a hook, can send the same signal with the Script
   API `OrderMgr.emitOmsStatusEvent`. See
   [How to Signal a Change](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md#how-to-signal-a-change).
   The signal carries no order data of its own. In both cases, B2C Commerce reacts to the signal by
   fetching the current order document, translates the **whole** document into a UCP order, and
   delivers it with a cryptographic signature. Everything the agent sees, including the full
   fulfillment history, comes from that document.

   **note:** **Salesforce OMS.** Not every change in Salesforce OMS sends an event. Only specific Salesforce OMS updates send one. Which updates these are, and when they trigger a UCP update, is described in [UCP Order Updates from Salesforce Order Management](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-salesforce-oms-order-updates.md).

   **note:** **Third-party OMS.** Send the signal without an event: an empty body (`{}`) or no body at all. The API still accepts a body with one `fulfillmentEvent` or `adjustment`, and B2C Commerce then appends that entry to the UCP order in addition to what your `retrieve` hook returns. This is **not recommended**: if your hook already reports the same step, for example a shipment in `omsData.shipments[]`, that step appears twice in the UCP order. Return everything from the `retrieve` hook instead, as described on this page. The `omsOrderId` property is ignored on a signal.

The quality of every update therefore depends on the order document. A field that is missing or wrong in
the order document is missing or wrong in the agent's view of the order. The rest of this page shows
what a UCP order looks like when the order is placed, which order-document field fills each part of
it, and how it grows as the OMS processes the order.

## Example: The UCP Order Right After Placement

The order below has two line items in one shipment. It has just been placed, so nothing has been
fulfilled yet. The currency is USD. Amounts are in minor units (cents).

```json
{
  "ucp": {
    "version": "2026-04-08"
  },
  "id": "00001234",
  "checkout_id": "a1b2c3d4e5f6a7b8c9d0e1f2a3",
  "permalink_url": "https://www.example.com/account/orders",
  "currency": "USD",
  "line_items": [
    {
      "id": "pli-001",
      "item": { "id": "SKU-001", "title": "Running Shoes", "price": 9999 },
      "quantity": { "original": 1, "total": 1, "fulfilled": 0 },
      "status": "processing",
      "totals": [
        { "type": "subtotal", "amount": 9999 },
        { "type": "items_discount", "amount": -1000 },
        { "type": "tax", "amount": 800 },
        { "type": "total", "amount": 9799 }
      ]
    },
    {
      "id": "pli-002",
      "item": { "id": "SKU-002", "title": "Sport Socks", "price": 1499 },
      "quantity": { "original": 2, "total": 2, "fulfilled": 0 },
      "status": "processing",
      "totals": [
        { "type": "subtotal", "amount": 2998 },
        { "type": "tax", "amount": 240 },
        { "type": "total", "amount": 3238 }
      ]
    }
  ],
  "fulfillment": {
    "expectations": [
      {
        "id": "ship-001",
        "method_type": "shipping",
        "line_items": [
          { "id": "pli-001", "quantity": 1 },
          { "id": "pli-002", "quantity": 2 }
        ],
        "destination": {
          "first_name": "Jane",
          "last_name": "Doe",
          "street_address": "123 Main St",
          "address_locality": "San Francisco",
          "address_region": "CA",
          "postal_code": "94105",
          "address_country": "US",
          "phone_number": "415-555-0100"
        }
      }
    ],
    "events": [
      {
        "id": "00001234",
        "type": "processing",
        "occurred_at": "2026-10-01T09:12:37Z",
        "description": "Order placed",
        "line_items": [
          { "id": "pli-001", "quantity": 1 },
          { "id": "pli-002", "quantity": 2 }
        ]
      }
    ]
  },
  "totals": [
    { "type": "subtotal", "amount": 12997 },
    { "type": "fulfillment", "amount": 599 },
    { "type": "tax", "amount": 1008 },
    { "type": "items_discount", "amount": -1000 },
    { "type": "total", "amount": 13604 }
  ]
}
```

The sections below go through this payload one part at a time.

## How Each Section Is Filled

In the tables, **Source** names the order-document field as your hook sets it (`snake_case`). Values
marked _platform_ are supplied by B2C Commerce, not by the order document. The hook property is `omsData`, on the order and on each line item. JSON examples write it as `oms_data`. `omsData.shipments[].created_date`, `omsData.returns[].created_date`, and `omsData.changes[].created_date` are each a `Date`, from `getCreatedDate()`. A string makes the update fail. JSON examples on this page write dates as ISO-8601 strings, which is how a `Date` is shown. Set a `Date` in the hook, not that string.

Monetary amounts are converted to the currency's **minor units**: ×100 for USD and EUR, ×1 for JPY,
×1000 for KWD. Fractions below one minor unit are truncated.

### `ucp` — Protocol Metadata

| UCP field | Source     | Rule                                                                                                                                                                                          |
| --------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `version` | _platform_ | The UCP version the agent platform declared when the order was placed, if B2C Commerce still holds the order and supports that version. Otherwise, the platform's configured default version. |

The version also determines whether discount amounts are negative or positive. See [`line_items[].totals`](#line_itemstotals--line-level-amounts)
and [`totals`](#totals--order-level-amounts).

### Order Identity

| UCP field       | Source                               | Rule                                                                                                                                                                                                                                                                                                                                                                                            |
| --------------- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`            | `order_no`                           | Copied as is.                                                                                                                                                                                                                                                                                                                                                                                   |
| `checkout_id`   | _platform_                           | The basket ID of the B2C Commerce order. If B2C Commerce no longer holds the order, `oms-` followed by `order_no`.                                                                                                                                                                                                                                                                              |
| `event_id`      | `order_no`                           | `event-` followed by `order_no`. From UCP version `2026-04-08` on, it isn't in the body but in the `Webhook-Id` header. The value is the same for every UCP order event of an order, so don't use it to remove duplicates.                                                                                                                                                                      |
| `created_time`  | `creation_date`, events, adjustments | The time of the most recent event in the update: the latest `occurred_at` of the fulfillment events and adjustments, and at least the order's creation time. An update without a newer dated event, for example, a canceled shipment or an undated change, repeats the previous time. From UCP version `2026-04-08` on, it isn't in the body but in the `Webhook-Timestamp` header, in seconds. |
| `permalink_url` | _platform_                           | The **Order Lookup URL** from the site's UCP channel configuration, used as is.                                                                                                                                                                                                                                                                                                                 |
| `currency`      | `currency`                           | The order's ISO 4217 currency code, copied as is. Sent from UCP version `2026-04-08` on.                                                                                                                                                                                                                                                                                                        |

### `line_items` — What Was Ordered

Each entry in `product_items[]` becomes one UCP line item. The option items and bundled items nested in a
product item aren't line items of their own. Their prices, discounts, and taxes are folded into the
line of the product item they belong to.

Bonus product lines aren't part of the UCP order. A product item with `bonus_product_line_item` set
to true is left out of `line_items`, the expectations, the fulfillment events, the adjustments, and
`items_discount`, together with its option and bundled items. Salesforce OMS order items carry no
bonus flag, so for those orders B2C Commerce recognizes a bonus line by the matching bonus line of the
B2C Commerce order.

| UCP field | Source                    | Rule                                                                                                                                                                                                                                                                                                                                                                 |
| --------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`      | `product_items[].item_id` | Copied as is. Fulfillment events refer to line items by this id, so it must be stable.                                                                                                                                                                                                                                                                               |
| `status`  | `quantity`                | Derived from the quantities below: `removed` if nothing of the line is left (`total` is 0), `fulfilled` if `fulfilled` reaches `total`, `partial` if some units were fulfilled, otherwise `processing`. Returned units don't change the status, because they were delivered. See [How the UCP order grows](#how-the-ucp-order-grows-as-the-oms-processes-the-order). |

#### `line_items[].item` — The Product

| UCP field | Source                                                                     | Rule                                                                                                                                                                                                                               |
| --------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`      | `product_items[].product_id`                                               | Copied as is.                                                                                                                                                                                                                      |
| `title`   | catalog product, else `product_items[].product_name`                       | The name of the catalog product with that id, in the shopper's checkout locale when B2C Commerce still holds the order, otherwise in the site's default locale. If the product is not in the site catalog, `product_name` is used. |
| `price`   | `product_items[].base_price` + `product_items[].option_items[].base_price` | Unit price in minor units, including the prices of the line's options. 0 if not set.                                                                                                                                               |

#### `line_items[].quantity` — Ordered vs. Fulfilled

| UCP field   | Source                                                                       | Rule                                                                                                                                                                                                                                                                                                                                                                   |
| ----------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `original`  | `product_items[].oms_data.quantity_ordered`, else `product_items[].quantity` | What the shopper ordered. Cancellations and returns don't change it. A value of 0 or less counts as not provided. 1 if neither is set.                                                                                                                                                                                                                                 |
| `total`     | `original` − `product_items[].oms_data.quantity_canceled`                    | The active quantity, never below 0. Returns don't change it.                                                                                                                                                                                                                                                                                                           |
| `fulfilled` | `omsData.shipments[]`                                                        | 0 at placement. Grows as units ship; see [How the UCP order grows](#how-the-ucp-order-grows-as-the-oms-processes-the-order). Never more than `total`. Shipments with the status `Voided` count as nothing. An item that the OMS marks as `fulfilled`, `return_initiated`, or `returned` is fulfilled in full, even without shipments, as for pickup and digital items. |

UCP quantities are whole numbers. A fractional quantity is rounded down, so a partly delivered unit
isn't reported as delivered.

#### `line_items[].totals` — Line-Level Amounts

| Type             | Source                                                                                                            | Emitted                                            |
| ---------------- | ----------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `subtotal`       | `product_items[].price` (the line total: quantity × unit price), plus the `price` of its option and bundled items | Always                                             |
| `items_discount` | `price` − `price_after_item_discount`, including the option and bundled items                                     | Only when greater than 0                           |
| `tax`            | `product_items[].tax`, plus the `tax` of its option and bundled items                                             | Always. The tax on the price **before** discounts. |
| `total`          | `subtotal` − `items_discount` + `tax`                                                                             | Always                                             |

In UCP version `2026-04-08` and later, B2C Commerce sends `items_discount` as a negative value. In
earlier versions, it's positive.

The line `tax` is the tax on the price before discounts. The order-level `tax` is the tax after
discounts. The line totals therefore don't add up to the order totals when the order has discounts.
This is expected.

**The line totals stay as placed.** The order document shows the current amounts, which shrink with
every cancellation and return. B2C Commerce adds back the amounts of the canceled and returned units,
so the line totals show what the shopper ordered. The reductions are reported only in
[`adjustments[]`](#how-returns-and-changes-become-adjustments). The current amount is the placed
amount plus the adjustments.

**Discounted lines.** A canceled or returned item can have had a discount, for example, from a
promotion. To show such a line as placed, B2C Commerce needs to know how much of the amount was
discount. Include the discount amounts in the changes (`item_discount_amount` and
`order_discount_amount`, and the tax on each), so B2C Commerce can add them back. Without them, the discount of the removed units is missing from the line and from the
order's `items_discount`, and both are too low.

**note:** **Third-party OMS.** Your `retrieve` hook must return the **current** totals, as Salesforce OMS does. After a cancellation or a return, lower the order totals (`product_sub_total`, `product_total`, `adjusted_merchandize_total_tax`, `order_total`) and the totals of the affected lines (`price`, `price_after_item_discount`, `tax`). Add the amount and the tax of a fee to `order_total`. B2C Commerce adds back the amounts of the changes to get the totals as placed. If your hook returns the placed totals, the amounts are counted twice and the totals of the UCP order are too high.

### `fulfillment.expectations` — How and Where the Order Ships

Each entry in `order.shipments[]` is a delivery group: how and where the shopper wants items delivered.
Without `omsData.shipments[]`, for example, right after placement, each delivery group becomes one
expectation:

| UCP field     | Source                                        | Rule                                                                     |
| ------------- | --------------------------------------------- | ------------------------------------------------------------------------ |
| `id`          | `order.shipments[].shipment_id`               | Copied as is.                                                            |
| `method_type` | _platform_                                    | Always `shipping`.                                                       |
| `line_items`  | `product_items[]` whose `shipment_id` matches | One entry per product item: its `item_id` and `quantity`.                |
| `description` | `order.shipments[].gift_message`              | Set only when the shipment is a gift (`gift` is true) and has a message. |

Once the OMS reports physical shipments in `omsData.shipments[]`, they drive the expectations: **one
expectation per shipment** instead of one per delivery group. This supports **split shipments**: the
OMS decides how to ship the order, and it can split a delivery group that the shopper requested into
several shipments, for example, when the items ship from different locations. Each shipment becomes
its own expectation, with its own items and expected delivery date.

| UCP field                    | Source                                       | Rule                                                                                                                                                                       |
| ---------------------------- | -------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                         | `omsData.shipments[].id`                     | Copied as is.                                                                                                                                                              |
| `line_items`                 | `omsData.shipments[].shipment_items[]`       | `product_item_id` and `quantity`. The quantities are capped at what is still active (ordered minus canceled), so they never exceed the line quantity after a cancellation. |
| `fulfillable_on`             | `omsData.shipments[].expected_delivery_date` | Set only when the shipment has an expected delivery date.                                                                                                                  |
| `destination`, `description` | The delivery group of the shipment's items   | The OMS shipments carry no address. The address and the gift message come from the delivery group that the shipment's product items belong to.                             |

The expectations always add up to the **active** quantity of each line, which is the ordered quantity
minus the canceled quantity. Three rules follow from this:

- **Shipments take their quantities from what is left.** The shipments are processed in the order of
  `omsData.shipments[]`. Each one gets its items, but never more than the active quantity that is still
  open. Canceled units are never expected. If a cancellation leaves nothing open for an item, that
  item isn't listed anymore, and a shipment without any open item isn't an expectation at all.
- **Voided shipments aren't expectations.** Their units didn't ship, so they are open again.
- **Open quantities stay with their delivery group.** Quantities that aren't in a shipment yet stay in
  one remaining expectation per delivery group. It has the ID of the delivery group (`order.shipments[].shipment_id`)
  and the address and gift message of the group. A delivery group without anything open has no remaining
  expectation.

A split shipment that isn't complete is therefore a mix of both views: one expectation for each OMS
shipment, and one remaining expectation for the delivery group with what isn't shipped yet. When all
active quantities of the delivery group are part of OMS shipments, the remaining expectation is gone,
and only the shipments are left.

For example, the shopper requested one delivery `ship-001` with one pair of shoes and two pairs of socks:

| Step in the OMS                                                                                                                                    | Expectations                                                                  |
| -------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| The order is placed. There are no OMS shipments yet.                                                                                               | `ship-001`: shoes 1, socks 2                                                  |
| The OMS creates shipment `A` with the shoes and one pair of socks.                                                                                 | `A`: shoes 1, socks 1<br>`ship-001`: socks 1 (what isn't shipped yet)         |
| The OMS creates shipment `B` with the second pair of socks.                                                                                        | `A`: shoes 1, socks 1<br>`B`: socks 1                                         |
| Later, shipment `B` is voided. (In `fulfillment.events[]`, its `shipped` event stays, and a `canceled` event is added, so the history isn't lost.) | `A`: shoes 1, socks 1<br>`ship-001`: socks 1 (the socks are open again)       |
| Alternative to the last two steps: the second pair of socks is canceled before `B` exists.                                                         | `A`: shoes 1, socks 1 (nothing is open, so there is no remaining expectation) |

`destination` is mapped from `order.shipments[].shipping_address`. If the shipment has no shipping address,
an empty address is sent.

| UCP field          | Source         |
| ------------------ | -------------- |
| `first_name`       | `first_name`   |
| `last_name`        | `last_name`    |
| `street_address`   | `address1`     |
| `extended_address` | `address2`     |
| `address_locality` | `city`         |
| `address_region`   | `state_code`   |
| `postal_code`      | `postal_code`  |
| `address_country`  | `country_code` |
| `phone_number`     | `phone`        |

### `fulfillment.events` — The `processing` Event

At placement, the events log holds a single `processing` event, which records that the order was
placed. It is present in every update.

| UCP field     | Source                                                                                                          |
| ------------- | --------------------------------------------------------------------------------------------------------------- |
| `id`          | `order_no`                                                                                                      |
| `occurred_at` | `creation_date`                                                                                                 |
| `line_items`  | Every product item of the order, with the quantity that was ordered. Cancellations and returns don't change it. |

### `totals` — Order-Level Amounts

| Type             | Source                                                                                                         | Emitted                                                                                                   |
| ---------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| `subtotal`       | `product_sub_total` + the item discounts                                                                       | Always. The merchandise total **before** item discounts.                                                  |
| `fulfillment`    | `shipping_total` + shipping discount                                                                           | Always, including 0 (free shipping is reported as 0). The shipping cost **before** the shipping discount. |
| `tax`            | `adjusted_merchandize_total_tax` + `adjusted_shipping_total_tax`                                               | Always, including 0                                                                                       |
| `items_discount` | Sum over all product items, including their option and bundled items, of `price` − `price_after_item_discount` | Only when greater than 0                                                                                  |
| `discount`       | (`product_sub_total` − `product_total`) + shipping discount                                                    | Only when greater than 0                                                                                  |
| `total`          | `order_total`                                                                                                  | Always                                                                                                    |

`product_sub_total` is already after the item discounts. `subtotal` adds the item discounts back,
the same amount as `items_discount` without its sign, and `product_sub_total` − `product_total` is the
order-level promotion alone. The shipping discount is the sum over all `shipping_items[]` of
`price` − `price_after_item_discount`, and it's reported in `discount`.

In UCP version `2026-04-08` and later, B2C Commerce sends `items_discount` and `discount` as negative
values. In earlier versions, they're positive. All other totals are non-negative.

Like the line totals, **the order totals stay as placed**. B2C Commerce adds the canceled and
returned amounts back to the current amounts of the order document, and removes fees that were
charged after placement. The order total plus the `total` of all adjustments is the current order
amount.

## How the UCP Order Grows as the OMS Processes the Order

After placement, an order usually moves through the OMS the same way. It is fulfilled (picked and
packed), handed over to the shipping provider, and shipped. The shopper receives the package, and the
order is complete. After each step, the OMS signals B2C Commerce, which sends a new update. What was
ordered and the totals stay the same. The **fulfillment events log grows** and the **line items' fulfillment state
advances**.

| OMS step                                         | `fulfillment.events` after the update                            | Line items                       |
| ------------------------------------------------ | ---------------------------------------------------------------- | -------------------------------- |
| Order placed                                     | `processing`                                                     | `processing`, fulfilled 0        |
| Fulfilled (picked and packed)                    | `processing`                                                     | `processing`, fulfilled 0        |
| Handed over to the shipping provider and shipped | `processing`, `shipped` (with tracking)                          | `fulfilled`, fulfilled = ordered |
| Shopper received the package                     | `processing`, `shipped`, `delivered`                             | `fulfilled`, fulfilled = ordered |
| Completed                                        | No new event; the last update already shows the complete history | `fulfilled`, fulfilled = ordered |

After delivery, the example order carries this events log, and both lines show `"status": "fulfilled"`
with `fulfilled` equal to `total`:

```json
"events": [
  { "id": "00001234",     "type": "processing", "occurred_at": "2026-10-01T09:12:37Z",
    "description": "Order placed",
    "line_items": [ { "id": "pli-001", "quantity": 1 }, { "id": "pli-002", "quantity": 2 } ] },
  { "id": "0fHVF0000004ab1OAA-shipped", "type": "shipped",    "occurred_at": "2026-10-02T15:48:05Z",
    "line_items": [ { "id": "pli-001", "quantity": 1 }, { "id": "pli-002", "quantity": 2 } ],
    "tracking_number": "1Z999AA10123456784", "tracking_url": "https://www.ups.com/track?num=1Z999AA10123456784", "carrier": "UPS",
    "description": "Shipment 0fHVF0000004ab1OAA shipped with UPS, tracking number 1Z999AA10123456784" },
  { "id": "0fHVF0000004ab1OAA-delivered", "type": "delivered",  "occurred_at": "2026-10-05T17:21:44Z",
    "line_items": [ { "id": "pli-001", "quantity": 1 }, { "id": "pli-002", "quantity": 2 } ],
    "tracking_number": "1Z999AA10123456784", "tracking_url": "https://www.ups.com/track?num=1Z999AA10123456784", "carrier": "UPS",
    "description": "Shipment 0fHVF0000004ab1OAA delivered" }
]
```

### Where the Growing Data Comes From

Each UCP order is rebuilt from scratch. See
[Why the UCP Order Is Built from the Shopper Order](#why-the-ucp-order-is-built-from-the-shopper-order).
The history comes from the order document every time. Salesforce OMS supplies these fields
automatically. A third-party `retrieve` hook returns them:

| Data in the UCP order             | Source in the order document                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `processing` event                | Always present, one per order. `occurred_at` is the **order's creation date** (`creation_date` on the order). `id` is `order_no`. `line_items` are the order's product items (`item_id`, `quantity`).                                                                                                                                                                                                                                                                                                                                                                     |
| `shipped` event                   | One per entry in `omsData.shipments[]`. `occurred_at` is the **shipment's creation date** (`omsData.shipments[].created_date`), the moment the OMS created the shipment and handed it to the carrier. `id` is `omsData.shipments[].id` followed by `-shipped`. `description` is derived. See [Event Descriptions](#event-descriptions). `line_items` come from `shipment_items[]` (`product_item_id` → `id`, `quantity`). Tracking comes from `tracking_number`, `tracking_url`, and `provider` (→ `carrier`).                                                            |
| `delivered` event                 | One per entry in `omsData.shipments[]` that has an `actual_delivery_date`. `occurred_at` is the **shipment's actual delivery date** (`omsData.shipments[].actual_delivery_date`). `id` is `omsData.shipments[].id` followed by `-delivered`. `line_items` and tracking are the same as for the `shipped` event of that shipment. `description` is derived. A shipment with the status `Voided` has no `delivered` event.                                                                                                                                                  |
| `canceled` event                  | One per `omsData.shipments[]` entry with the status `Voided`: `id` is `omsData.shipments[].id` followed by `-canceled`, and `occurred_at` is the shipment's creation date. The `shipped` event of the shipment stays.                                                                                                                                                                                                                                                                                                                                                     |
| `canceled` event for a delivery   | One per delivery group (`order.shipments[]`) whose product items are all canceled in full. `id` is `canceled-` followed by the `shipment_id` of the group, and `line_items` are the canceled items and quantities. `occurred_at` is the creation date of the latest cancel change of the group, so a group that is canceled unit by unit is dated at the last unit. There is no tracking. For an order that failed, the `canceled` event and its cancellation adjustment are dated at the last modification of the order, so the date moves when the order changes later. |
| `line_items[].quantity.fulfilled` | The sum of `omsData.shipments[].shipment_items[].quantity` per `product_item_id`, without voided shipments. If `product_items[].oms_data.status` is `fulfilled`, `return_initiated`, or `returned`, the quantity is `total`.                                                                                                                                                                                                                                                                                                                                              |
| `line_items[].quantity.total`     | `product_items[].oms_data.quantity_ordered` − `product_items[].oms_data.quantity_canceled`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| `line_items[].status`             | Derived from the quantities, see [`line_items`](#line_items--what-was-ordered).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

With Salesforce OMS, B2C Commerce reads this document when one of the updates occurs. With a
third-party OMS, update the state your `retrieve` hook reads before you send the signal to
`oms-status-events`. Otherwise the update shows the previous state. The hook must return the complete
history every time. A shipment that the hook no longer returns disappears from the agent's view.

### Event Descriptions

Every fulfillment event carries a `description`. B2C Commerce derives it from the order document,
so you don't set it. The default texts are in English:

| Event                        | Description                                                                                                                                                             |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `processing`                 | `Order placed`                                                                                                                                                          |
| `shipped`                    | `Shipment <id> shipped`, extended with the carrier and the tracking number when the shipment has them: `Shipment <id> shipped with <carrier>, tracking number <number>` |
| `delivered`                  | `Shipment <id> delivered`                                                                                                                                               |
| `canceled` (voided shipment) | `Shipment <id> canceled`                                                                                                                                                |
| `canceled` (delivery)        | `Delivery canceled`                                                                                                                                                     |

`<id>` is `omsData.shipments[].id`. To show a different text to the shopper, change `description` in the
[`modifyEventPayload` hook](#payload-hook).

## How Returns and Changes Become `adjustments[]`

`adjustments[]` is the log of everything that took money or units out of the order: cancellations,
returns, refunds, delivery charge reductions, and fees. The order totals and the line totals stay as
placed. The adjustments are the only place where the reductions show. B2C Commerce rebuilds the **whole log** from the order document for every
update, so each update lists all adjustments to date. Two lists in `omsData` feed it:

- **`omsData.returns[]`** holds the return requests of the shopper: what was asked for, and how far
  the OMS got. A return request moves no money.
- **`omsData.changes[]`** holds what was actually carried out: cancellations, executed returns,
  delivery charge adjustments, and fees. This is where the money is.

### The Order Document: `omsData.returns[]` and `omsData.changes[]`

| Field                                                                    | Meaning                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `returns[].id`                                                           | ID of the return. Becomes part of the adjustment IDs.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `returns[].return_number`                                                | The number of the return, used in the text of a canceled return.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `returns[].status`                                                       | `draft`, `activated`, `pending`, `closed`, or `canceled`. Anything else is treated as open.                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| `returns[].created_date`                                                 | When the return was requested. A `Date`, from `getCreatedDate()`. A string makes the update fail.                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `returns[].items[]`                                                      | The returned products: `product_item_id`, `quantity` (requested), `quantity_received`, `quantity_rejected`, `reason`, `reason_text`, `reason_for_rejection`, and `change_id`.                                                                                                                                                                                                                                                                                                                                                                            |
| `returns[].items[].change_id`                                            | The `id` of the entry in `changes[]` that carried out this item. Set only for what was received.                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `changes[].id`                                                           | ID of the change.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `changes[].type`                                                         | `cancel`, `return`, `return_fee`, `cancel_fee`, or `delivery_charge_adjustment`.                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `changes[].created_date`                                                 | When the change was carried out. A `Date`, from `getCreatedDate()`. A string makes the update fail.                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `changes[].product_item_id` / `shipping_item_id`                         | The item the change applies to. Exactly one is set. A change for a shipping item is a reduction of the shipping charge.                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `changes[].quantity`                                                     | The units of the change. Negative for a `cancel` or `return`, because the units leave the order. Positive for a fee. 0 for a `delivery_charge_adjustment`.                                                                                                                                                                                                                                                                                                                                                                                               |
| `changes[].amount`, `changes[].tax_amount`                               | The money of the change. `amount` is the money that is actually refunded for the units, without tax. It is the final amount, including **all discounts**: the item discount **and the prorated share of the order discounts**. A discounted unit therefore has a lower `amount` than its list price. `tax_amount` is the tax on `amount`. Both are negative for a `cancel` or `return`, because the money leaves the order. For a fee, `amount` is the fee, and both are positive. For a `delivery_charge_adjustment`, they can be positive or negative. |
| `changes[].item_discount_amount`, `changes[].item_discount_tax_amount`   | The discount of the line itself that is included in `amount`, and the tax on it. Provide it together with the order discount: if one of them is missing or wrong, the totals drift from their original values.                                                                                                                                                                                                                                                                                                                                           |
| `changes[].order_discount_amount`, `changes[].order_discount_tax_amount` | The prorated share of the order discounts that is included in `amount`, and the tax on it. Provide it together with the item discount: if one of them is missing or wrong, the totals drift from their original values.                                                                                                                                                                                                                                                                                                                                  |
| `changes[].reason`                                                       | Why the change happened.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |

As for shipments, the IDs must be consistent: `product_item_id` has to match an existing
`product_items[].item_id`. A reference that matches nothing can't be linked to a line item of the order.

### What the UCP Order Contains

| What happened                                                 | `adjustments[]` entry                                                                                                  | `status`    | Totals                           |
| ------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- | ----------- | -------------------------------- |
| The shopper requested a return                                | One `return` entry per return, listing all its items                                                                   | `pending`   | None                             |
| A return was received                                         | One `return` entry with `-completed` in its id, listing the received units. It is added only together with its refund. | `completed` | None: the money is on the refund |
| A return was received and refunded                            | One `refund` entry per return, from its changes                                                                        | `completed` | `total`                          |
| A return closed and some items were rejected or never arrived | One `return` entry with `-failed` in its id, listing those units                                                       | `failed`    | None                             |
| A return was canceled                                         | One `return` entry with `-canceled` in its id, without items                                                           | `failed`    | None                             |
| Items were canceled                                           | One `cancellation` entry                                                                                               | `completed` | `total`                          |
| The delivery charge was reduced                               | One `delivery_charge_adjustment` entry, without items                                                                  | `completed` | `total`                          |
| A fee was charged                                             | One `return_fee` or `cancel_fee` entry, without items                                                                  | `completed` | `fee`, `tax` (if not 0), `total` |

The rules behind the table:

- **One entry per business event, not per record.** The OMS keeps one change per order item, so
  canceling an order of ten items creates ten changes within seconds. They become one `cancellation`
  entry that lists every item and sums the money. Changes of the same type that happened within 60
  seconds of the first change of a group are merged. Changes that are further apart stay separate
  entries, for example an item canceled a day after another. Different types are never merged, so a
  return and its return fee stay two entries, and the changes of two different returns are never
  merged either.
- **A return has a request and an outcome.** The request is always reported as `pending`. It stays
  in the log and is not replaced when the return completes. The outcome follows as its own entries:
  the `completed` entry and the `refund` for what was received, and a `failed` entry for what was
  not. A fully received return is three entries, however many items it has.
- **A return reports its outcome when it is final.** While the return is `draft`, `activated`, or
  `pending`, only the request is reported. When it is `closed`, the units that were rejected, or that
  were never carried out, make up the `failed` entry. Units that were received are in the refund.
  The `completed` entry lists the quantity of the change that the refund lists, not the received
  counter of the return item, because the OMS sets the refunded quantity independently of the
  received and rejected counters. A
  `canceled` return never has a change.
- **Money appears only on `completed` entries, and as a single `total`.** A `pending` or `failed`
  entry has no totals, and neither has the `completed` return entry, because its refund carries the
  money. A cancellation, a refund, and a delivery charge reduction carry only a negative `total`,
  which is the amount plus its tax, because UCP doesn't allow a negative `subtotal` or `tax`. A fee is
  the only entry with a breakdown: `fee`, then `tax` if the fee has tax, then `total`, all positive.
- **A change without an `amount` is not reported.** An entry of zero would claim that nothing was
  refunded.
- **Signs follow UCP.** Quantities and amounts that leave the order (cancellations, returns,
  refunds) are negative. Fees are positive. In the order document, send the changes with the signs
  that are described above. B2C Commerce uses the size of the values and sets the UCP sign itself, so
  a wrong sign in a change doesn't change the adjustment. The one exception is the
  `delivery_charge_adjustment`: it keeps the sign of the order document, so a reduction is negative
  and an increase of the charge is positive.
- **Products only.** Only products are returned, and UCP line items hold products. A shipping charge
  is never listed as an item. If the shipping charge is reduced when a return is carried out, it is
  its own change, which is an order-level `delivery_charge_adjustment` entry without `line_items`.
  Whether the shipping charge is reduced depends on the shipping reduction that is requested with the
  return. See
  [Shipping Charge Reduction](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-salesforce-oms-order-updates.md#shipping-charge-reduction).
- **Stable IDs.** The IDs are rebuilt identically from the same document:

  | Entry                                           | `id`                                                     |
  | ----------------------------------------------- | -------------------------------------------------------- |
  | Return request                                  | `return-<returns[].id>`                                  |
  | Items received                                  | `return-<returns[].id>-completed`                        |
  | Items not returned                              | `return-<returns[].id>-failed`                           |
  | Canceled return                                 | `return-<returns[].id>-canceled`                         |
  | Refund                                          | `refund-<changes[].id>` of the first change of the group |
  | Cancellation, delivery charge reduction, or fee | `change-<changes[].id>` of the first change of the group |

- **Stable order.** Entries are sorted by `occurred_at`. A `completed` or `failed` return entry
  carries the creation date of its return, because the order document has no update date, so it sits
  directly behind its request. Refunds, cancellations, delivery charge reductions, and fees follow
  at their own time.
- **Missing dates.** If a return or change has no `created_date`, `occurred_at` falls back to the
  order's creation date.

### Adjustment Descriptions

Every adjustment needs a `description`. It is the `reason` of the change, or the `reason` of the
return items for a request. The reasons of the merged records are joined with a comma, and the text
is cut at 1,000 characters. For a `failed` entry the `reason_for_rejection` is used first. If there is
no reason, B2C Commerce uses a default text:

| Entry                     | Default description                                                |
| ------------------------- | ------------------------------------------------------------------ |
| Return request            | `Return requested`                                                 |
| Items received            | `Return completed`                                                 |
| Items not returned        | `Return closed with items rejected or not received`                |
| Canceled return           | `Return <return_number> canceled` (the `id` if there is no number) |
| Refund                    | `Refund`                                                           |
| Cancellation              | `Cancellation`                                                     |
| Delivery charge reduction | `Delivery charge reduction`                                        |
| Return fee                | `Return fee`                                                       |
| Cancellation fee          | `Cancellation fee`                                                 |

### Example: A Return from Request to Refund

A shopper returns two units of `pli-002` (a $20.00 product, $2.00 tax each). The `retrieve` hook
returns the following `omsData` after the return was requested, and again after it was received:

```json
"oms_data": {
  "returns": [
    {
      "id": "0Ra000000000001",
      "return_number": "R-0001",
      "status": "closed",
      "created_date": "2026-10-10T08:00:00Z",
      "items": [
        { "id": "0Rb000000000001", "product_item_id": "pli-002",
          "quantity": 2, "quantity_received": 2, "quantity_rejected": 0,
          "reason": "Defective", "change_id": "802000000000001" }
      ]
    }
  ],
  "changes": [
    { "id": "802000000000001", "type": "return", "created_date": "2026-10-12T14:30:00Z",
      "product_item_id": "pli-002", "quantity": -2, "amount": -40.00, "tax_amount": -4.00,
      "reason": "Defective" }
  ]
}
```

While the return is open, the UCP order holds only the request. After the return is closed, it holds
the request, the completed entry, and the refund:

```json
"adjustments": [
  { "id": "return-0Ra000000000001", "type": "return", "status": "pending",
    "occurred_at": "2026-10-10T08:00:00Z", "description": "Defective",
    "line_items": [ { "id": "pli-002", "quantity": -2 } ] },
  { "id": "return-0Ra000000000001-completed", "type": "return", "status": "completed",
    "occurred_at": "2026-10-10T08:00:00Z", "description": "Defective",
    "line_items": [ { "id": "pli-002", "quantity": -2 } ] },
  { "id": "refund-802000000000001", "type": "refund", "status": "completed",
    "occurred_at": "2026-10-12T14:30:00Z", "description": "Defective",
    "line_items": [ { "id": "pli-002", "quantity": -2 } ],
    "totals": [ { "type": "total", "amount": -4400 } ] }
]
```

Had the shopper sent back only one unit and the merchant rejected the other (`quantity_received`
1, `quantity_rejected` 1, and a change of `quantity` 1), the completed entry and the refund would
cover one unit, and a further entry, `return-0Ra000000000001-failed` with status `failed` and
`"quantity": -1`, would report the rejected unit.

### Example: A Cancellation and the Totals as Placed

The running shoes (`pli-001`) are canceled, for example, because the item can't be delivered. They cost $99.99 with a $10.00 item discount and
\$7.20 tax after the discount. The order document reports one change for the item. Its amount is the net price after the
discount, and the discount is reported next to it:

| Field of the change                 | Value         |
| ----------------------------------- | ------------- |
| `type`                              | `cancel`      |
| `product_item_id`                   | `pli-001`     |
| `quantity`                          | -1            |
| `amount` (net price after discount) | -89.99        |
| `tax_amount`                        | -7.20         |
| `item_discount_amount`              | -10.00        |
| `item_discount_tax_amount`          | -0.80         |
| `reason`                            | Item canceled |

The current amounts of the order document have already lost the shoes. The UCP order adds the money that left the order to the current amounts, so the totals show the order
as it was placed. The cancellation is reported only in `adjustments[]`, with the net amount and its
tax: 89.99 + 7.20 = \$97.19.

```json
"line_items": [
  { "id": "pli-001", "status": "removed",
    "quantity": { "original": 1, "total": 0, "fulfilled": 0 },
    "totals": [ { "type": "subtotal", "amount": 9999 }, { "type": "items_discount", "amount": -1000 },
                { "type": "tax", "amount": 800 }, { "type": "total", "amount": 9799 } ] }
],
"totals": [
  { "type": "subtotal", "amount": 12997 }, { "type": "fulfillment", "amount": 599 },
  { "type": "tax", "amount": 1008 }, { "type": "items_discount", "amount": -1000 },
  { "type": "total", "amount": 13604 }
],
"adjustments": [
  { "id": "change-802VF00000AbC3bYAB", "type": "cancellation", "status": "completed",
    "occurred_at": "2026-10-01T11:30:05Z", "description": "Item canceled",
    "line_items": [ { "id": "pli-001", "quantity": -1 } ],
    "totals": [ { "type": "total", "amount": -9719 } ] }
]
```

The line and the order totals are the same as in the update right after placement. The line's
`items_discount` and the line `tax` (the tax before the discount: 7.20 + 0.80) are restored, because the change carries the discount and its tax. The current amount of the order is 13604 − 9719 = 3885. The delivery still
holds the socks, so there is no `canceled` event.

## Payload Hook

If you must change the UCP order before it is signed and delivered, register the
`sfcc.ucp.orderWebhook.v1.modifyEventPayload` hook in your site cartridge's `hooks.json`:

```json
{ "name": "sfcc.ucp.orderWebhook.v1.modifyEventPayload", "script": "./ucp/modifyEventPayload.js" }
```

B2C Commerce calls it with the finished UCP order, and you change the order in place. The `payload` argument is a script object. Read and write camelCase properties, such as `checkoutId`, `eventId`, and `permalinkUrl`. B2C Commerce serializes the order to snake_case when it sends the order. The JSON samples on this page show that sent format.

```js
"use strict";
var Status = require("dw/system/Status");

exports.modifyEventPayload = function (payload) {
  payload.permalinkUrl = "https://merchant.example.com/orders/" + payload.id;
  return new Status(Status.OK);
};
```

Keep these rules in mind:

- **Always return `Status.OK`.** If the hook throws, times out, or returns an error, the update is
  not sent and is not retried. The log shows `reason='hook_failed'`, see
  [Troubleshooting UCP Order Updates](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-troubleshooting.md#failed-hooks).
- **Don't change `id`, `checkoutId`, or `eventId`.** If any of them changes, the update is not
  delivered.
- **Keep it fast.** The hook runs under a time limit. Don't call your OMS from it.
- **Don't use it to fix missing history.** Return the complete history from your `retrieve` hook
  instead. The hook is for presentation, such as links or texts.
