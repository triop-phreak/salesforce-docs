---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ffb13d8a3c873a3855512e10ac7f7cd62335618b55c0127fdbbd36bfa51433d
title: UCP Order Updates from Salesforce Order Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/ucp/ucp-salesforce-oms-order-updates.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-salesforce-oms-order-updates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e033b5cf19a85cd9f832848b9ca7be9ebe96873f72f743b2566ed37182ae8b8f
products:
  - B2C Commerce
---
# UCP Order Updates from Salesforce Order Management

B2C Commerce and Salesforce Order Management (Salesforce OMS) are pre-integrated. There is no
separate integration to build. Model each delivery with a **Shipment** and its **ShipmentItem**
records. See [Fulfillment Data Mapping](#fulfillment-data-mapping). B2C Commerce sends order changes
from Salesforce OMS to the agent platform through that integration. B2C Commerce listens for changes
to the order's line items and turns specific changes into an update for the agent platform. It relies
on fields that Salesforce OMS manages itself.

The updates depend on actions in Salesforce OMS. A user can take those actions manually, an internal
process such as a flow or an automated job can take them, or an outside system can take them. For
example, a shipping provider reports a shipment.

This page explains which Salesforce OMS updates send an event, which UCP update each one produces,
and how B2C Commerce combines them.

To learn how the UCP order in each update is built from the order document, see
[How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md).
For the overall lifecycle, see
[Order Post-Processing Events in the UCP Order Lifecycle](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md).
To find out why an update didn't arrive, see [Troubleshooting UCP Order Updates](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-troubleshooting.md).

## Events Triggered by Salesforce OMS Updates

Salesforce OMS publishes a change event whenever an **order item summary** changes. Each event
covers one line item and carries the old and new values of each changed field. B2C Commerce looks at
these quantities and sends an update only when one of them changes as shown:

![Salesforce OMS changes mapped to UCP updates: QuantityFulfilled increases, shipment started, shipped event in fulfillment.events; QuantityDelivered increases, shipment completed, delivered event in fulfillment.events; QuantityCanceled increases, items canceled, cancellation in adjustments; QuantityReturnInitiated increases, return initiated, return without amount in adjustments; QuantityReturned increases, return completed, return with refunded amount in adjustments. B2C Commerce collects the events for 60 seconds and sends one update.](https://developer.salesforce.com/media/b2c-commerce/salesforce-oms-to-ucp-event-mapping.png)

**note:** The diagram shows the five quantity increases. A decrease of `QuantityReturnInitiated` also sends an update. That row is in the table.

| Salesforce OMS change               | UCP update                | Where it appears                                                                                         |
| ----------------------------------- | ------------------------- | -------------------------------------------------------------------------------------------------------- |
| `QuantityFulfilled` increases       | Shipment started          | `fulfillment.events[]`: `shipped` event with tracking                                                    |
| `QuantityDelivered` increases       | Shipment completed        | `fulfillment.events[]`: `delivered` event                                                                |
| `QuantityCanceled` increases        | Items canceled            | `adjustments[]`: `cancellation` with negative quantities and amount                                      |
| `QuantityReturnInitiated` increases | Return initiated          | `adjustments[]`: `return` with negative quantities and no amount                                         |
| `QuantityReturned` increases        | Return completed          | `adjustments[]`: `return` and `refund` with negative quantities, and the refunded amount on the `refund` |
| `QuantityReturnInitiated` decreases | Return closed or canceled | `adjustments[]`: the outcome of the return is added, see [Return](#return)                               |

All other changes to an order in Salesforce OMS don't trigger a UCP update. For example, other
fulfillment processing, such as creating a fulfillment order, changes the order item summary's
`Status` to `Allocated` in Salesforce OMS. That change sends no UCP update.

Only orders that were placed through a UCP agent platform channel send updates. Events of all other
orders are ignored.

The quantity change is only the **signal**. The content of the update doesn't come from the event.
For each update, B2C Commerce reads the whole order from Salesforce OMS and builds the complete UCP
order from it, so every update carries the full history to date.

The changes follow the order lifecycle in Salesforce OMS, which doesn't allow them to overlap:

- Units can be **canceled** only before their fulfillment starts.
- After fulfillment has started, it must be **completed**.
- After fulfillment is completed, only **returns** are possible.

## Fulfillment

### Shipment Started

**Shipment started** marks the dispatch of the items of a fulfillment order. Don't set
`QuantityFulfilled` manually. Salesforce OMS updates it automatically for all items of a
**fulfillment order** when the fulfillment order's status changes to **Fulfilled**.

An order can be split into **several fulfillment orders**, for example, when items ship from
different locations. Each fulfillment order covers specific line items and quantities. When a
fulfillment order changes to Fulfilled, Salesforce OMS raises `QuantityFulfilled` only on its own
line items, by the quantities it manages. Each fulfillment order therefore triggers its own
**Shipment started** update. B2C Commerce combines fulfillment orders that change to Fulfilled within
the same 60 seconds into one update. See [Event Batching and Timing](#event-batching-and-timing).

### Shipment Completed

**Shipment completed** completes the fulfillment when the shopper receives the items.

Don't set `QuantityDelivered` manually.

**note:** Shipment completed updates aren't available yet. Model each delivery with a **Shipment** and its **ShipmentItem** records and set the shipment status to **Delivered**.

### Fulfillment Data Mapping

The quantity change signals a shipment. The corresponding **Shipment** and **ShipmentItem** records
in Salesforce OMS provide the fulfillment details for the shipped items. For each update, B2C
Commerce reads the order's shipments and builds the UCP fulfillment data from them: the `shipped` and
`delivered` events, their line items and tracking, and the line items' fulfilled quantities.
[Where the Growing Data Comes From](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md#where-the-growing-data-comes-from)
describes how each field is mapped.

**important:** Model every delivery in Salesforce OMS with a **Shipment** and its **ShipmentItem** records. If Salesforce OMS doesn't use Shipment records, then the agent platform receives no fulfillment data. B2C Commerce sends the update, but the update contains no `shipped` event, no tracking, and no fulfilled quantities.

### Canceled Deliveries

Two situations add a `canceled` event to `fulfillment.events[]`:

- **A shipment is voided.** If the status of a Shipment in Salesforce OMS is **Voided**, the shipment
  keeps its `shipped` event and gains a `canceled` event. Its units are no longer counted as shipped.
  Voiding a shipment doesn't send an update itself. The event shows up with the next update of the
  order.
- **All items of a delivery are canceled.** When every item of a delivery has been canceled in full,
  B2C Commerce adds one `canceled` event for that delivery. The cancellation raises
  `QuantityCanceled`, which sends the update (see [Cancellation](#cancellation)), and the `canceled`
  event is part of that same update. A consumer that reads only
  `fulfillment.events[]` then sees a final `canceled` event instead of a stale `processing` event. The
  event has no tracking. If only some items are canceled, there is no event, because the rest of the
  delivery can still ship.

#### Example: A Voided Shipment

An order with two lines ships in one shipment with UPS. Later, the shipment is voided in Salesforce
OMS, for example, because the carrier lost the package. The `shipped` event stays in the log, and the
`canceled` event is added. The `canceled` event has the creation date of the shipment and repeats its
items and tracking. The units count as not shipped again, so both lines are back to `processing`
with `fulfilled` set to 0:

```json
"line_items": [
  { "id": "pli-001", "status": "processing", "quantity": { "original": 1, "total": 1, "fulfilled": 0 } },
  { "id": "pli-002", "status": "processing", "quantity": { "original": 2, "total": 2, "fulfilled": 0 } }
],
"fulfillment": {
  "events": [
    { "id": "00001234", "type": "processing", "description": "Order placed",
      "occurred_at": "2026-10-01T09:12:37Z",
      "line_items": [ { "id": "pli-001", "quantity": 1 }, { "id": "pli-002", "quantity": 2 } ] },
    { "id": "0fHVF0000004ab1OAA-shipped", "type": "shipped",
      "description": "Shipment 0fHVF0000004ab1OAA shipped with UPS, tracking number 1Z999AA10123456784",
      "occurred_at": "2026-10-02T15:48:05Z",
      "line_items": [ { "id": "pli-001", "quantity": 1 }, { "id": "pli-002", "quantity": 2 } ],
      "tracking_number": "1Z999AA10123456784",
      "tracking_url": "https://www.ups.com/track?num=1Z999AA10123456784", "carrier": "UPS" },
    { "id": "0fHVF0000004ab1OAA-canceled", "type": "canceled",
      "description": "Shipment 0fHVF0000004ab1OAA canceled",
      "occurred_at": "2026-10-02T15:48:05Z",
      "line_items": [ { "id": "pli-001", "quantity": 1 }, { "id": "pli-002", "quantity": 2 } ],
      "tracking_number": "1Z999AA10123456784",
      "tracking_url": "https://www.ups.com/track?num=1Z999AA10123456784", "carrier": "UPS" }
  ]
}
```

A voided shipment has no `delivered` event, and its units return to the open quantity of the line.

#### Example: A Delivery Canceled in Full

The shopper cancels the whole order before anything ships. Every item of the delivery `ship-001` is
canceled, so one `canceled` event is added for the delivery. Its ID is `canceled-` followed by the
ID of the delivery, and it is dated at the last cancellation of the delivery. Both lines are
`removed`. The description doesn't name a shipment, because a delivery isn't a shipment:

```json
"line_items": [
  { "id": "pli-001", "status": "removed", "quantity": { "original": 1, "total": 0, "fulfilled": 0 } },
  { "id": "pli-002", "status": "removed", "quantity": { "original": 2, "total": 0, "fulfilled": 0 } }
],
"fulfillment": {
  "events": [
    { "id": "00001234", "type": "processing", "description": "Order placed",
      "occurred_at": "2026-10-01T09:12:37Z",
      "line_items": [ { "id": "pli-001", "quantity": 1 }, { "id": "pli-002", "quantity": 2 } ] },
    { "id": "canceled-ship-001", "type": "canceled", "description": "Delivery canceled",
      "occurred_at": "2026-10-01T11:04:12Z",
      "line_items": [ { "id": "pli-001", "quantity": 1 }, { "id": "pli-002", "quantity": 2 } ] }
  ]
}
```

If the shopper had canceled only the socks, the delivery would still hold the shoes. There would be
no `canceled` event, and the cancellation would show only in `adjustments[]`.

## Adjustments

Like the fulfillment data, the adjustments aren't taken from the event. The quantity change only
signals that something happened. For each update, B2C Commerce reads the order's returns and changes
from Salesforce OMS and builds the **complete** `adjustments[]` log from them, so every update lists
all adjustments to date. [How Returns and Changes Become `adjustments[]`](ucp-order-built-from-shopper-order.md#how-returns-and-changes-become-adjustments)
describes how each field is mapped.

The order totals and the line item totals in the update stay **as placed**. Cancellations, returns,
and fees show only in `adjustments[]`. The current amounts are the placed totals plus the adjustments.

For example, a $136.04 order loses one pair of socks ($14.99 plus $1.20 tax) to a cancellation.
Salesforce OMS now shows a current total of $119.85. The UCP order still shows the total as placed and
reports the reduction as an adjustment:

|                                                 | Amount    |
| ----------------------------------------------- | --------- |
| `totals[]` `total` in the UCP order (as placed) | 13604     |
| `adjustments[]` `cancellation` `total`          | −1619     |
| **Current amount** (the sum of both)            | **11985** |

### Cancellation

A shopper can cancel an order with a Shopper Orders API request
([`cancelOmsOrder`](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-orders?meta=cancelOmsOrder),
`POST /orders/{orderNo}/actions/oms-cancel-order`). That request always cancels the **complete
order**: `QuantityCanceled` increases on every line item, and the UCP order gets one `cancellation`
adjustment that covers all line items and the full order amount.

A service rep can also cancel in Salesforce OMS, including **partial** cancellations of single items
or units. The adjustment then covers only the canceled items and their amount.

Cancellations of the same order within a minute are one adjustment. A cancellation fee is a separate
`cancel_fee` adjustment. If a cancellation reduces the shipping charge, that reduction is a
separate `delivery_charge_adjustment` adjustment without line items. See
[Shipping Charge Reduction](#shipping-charge-reduction).

#### Example: A Partial Cancellation

A service rep cancels one of the two pairs of socks, because the item is out of stock, before the
order is fulfilled. The `cancellation` lists the canceled unit and one negative `total`, which is the
net price of $14.99 plus $1.20 tax. The line keeps its totals as placed, and its quantity shows what
is left. The order totals don't change. The rep doesn't request the shipping reduction, so there is no
`delivery_charge_adjustment`. The delivery still holds the shoes and one pair of socks, so there is no
`canceled` event:

```json
"line_items": [
  { "id": "pli-002", "status": "processing",
    "quantity": { "original": 2, "total": 1, "fulfilled": 0 },
    "totals": [ { "type": "subtotal", "amount": 2998 }, { "type": "tax", "amount": 240 },
                { "type": "total", "amount": 3238 } ] }
],
"adjustments": [
  { "id": "change-802VF00000AbC1xYAB", "type": "cancellation", "status": "completed",
    "occurred_at": "2026-10-01T10:21:48Z", "description": "Out of stock",
    "line_items": [ { "id": "pli-002", "quantity": -1 } ],
    "totals": [ { "type": "total", "amount": -1619 } ] }
]
```

The example shows only the changed parts of the UCP order. `pli-001` is not changed.

#### Example: A Shopper Cancels the Whole Order

The shopper cancels the order in the storefront with `cancelOmsOrder`. Salesforce OMS creates one
change for each item, within a few seconds. B2C Commerce combines them into one `cancellation` that
lists both lines: $97.19 for the shoes and $32.38 for the socks. The request also reduces the shipping
charge, so the $5.99 shipping and its $0.48 tax are reported as a separate
`delivery_charge_adjustment`, without line items. See
[Shipping Charge Reduction](#shipping-charge-reduction).

```json
"adjustments": [
  { "id": "change-802VF00000AbC2aYAB", "type": "cancellation", "status": "completed",
    "occurred_at": "2026-10-01T11:04:12Z", "description": "Customer changed their mind",
    "line_items": [ { "id": "pli-001", "quantity": -1 }, { "id": "pli-002", "quantity": -2 } ],
    "totals": [ { "type": "total", "amount": -12957 } ] },
  { "id": "change-802VF00000AbC2dYAB", "type": "delivery_charge_adjustment", "status": "completed",
    "occurred_at": "2026-10-01T11:04:13Z", "description": "Delivery charge reduction",
    "totals": [ { "type": "total", "amount": -647 } ] }
]
```

Together, the two adjustments are the full order amount: −12957 − 647 = −13604. Because every item is
canceled, the delivery also gets the `canceled` event of the
[previous example](#example-a-delivery-canceled-in-full), and both lines are `removed`.

### Return

A return is reported with a **request** and an **outcome**. The request stays in the UCP order for
good. The outcome is added next to it when the return reaches a final status. It is a `completed`
`return` and its `refund` for what came back, or a `failed` entry for what did not come back:

| Return in Salesforce OMS                                                                   | Update               | `adjustments[]`                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------ | -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The shopper or a service rep starts the return. `QuantityReturnInitiated` increases.       | **Return initiated** | A `return` adjustment with the status `pending`, listing all returned units and **no amount**: no money has moved yet.                                                                                                           |
| The returned items are received and the return is completed. `QuantityReturned` increases. | **Return completed** | The `pending` request stays. A `return` adjustment with the status `completed` lists the received units without an amount, and a `refund` adjustment with the status `completed` carries the same units and the refunded amount. |
| The return is closed, but some items were rejected or never arrived.                       | **Return completed** | The `pending` request stays. The received units are completed and refunded as in the completed return, and a `return` adjustment with the status `failed` lists the units that were not returned.                                                  |
| The return is canceled. `QuantityReturnInitiated` decreases.                               | **Return canceled**  | The `pending` request stays, and a `return` adjustment with the status `failed` and without items is added.                                                                                                                      |

The status of the return in Salesforce OMS decides what is reported:

- `Draft`, `Activated`, and `Pending` are open. Only the request is reported, because everything can
  still change.
- `Closed` is final. The completed entry and the refund cover what was received, and a `failed` entry
  covers what was rejected or never carried out.
- `Canceled` is final. Salesforce OMS doesn't complete the return, so the return has no refund.

The `completed` `return` entry is a status echo and is added only together with its refund. It lists
the units of the refund. Salesforce OMS sets the refunded quantity independently of the received and
rejected counters, so these units can differ from the received counter of the return item.

A shopper starts a return with a Shopper Orders API request
([`returnOmsOrder`](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-orders?meta=returnOmsOrder),
`POST /orders/{orderNo}/actions/oms-return-order`), or a service rep starts it in Salesforce OMS. A
return fee is a separate `return_fee` adjustment. A reduction of the shipping charge is a separate
`delivery_charge_adjustment`. See [Shipping Charge Reduction](#shipping-charge-reduction).

**note:** When a return is canceled, Salesforce OMS puts the initiated quantity back. `QuantityReturnInitiated` decreases, and that sends the update.

### Shipping Charge Reduction

A cancellation or a return in Salesforce OMS can also reduce the shipping charge. B2C Commerce reports
that reduction as its own `delivery_charge_adjustment` adjustment, next to the `cancellation` or the
`refund`. Whether the reduction happens depends on the shipping reduction that is requested with the
cancellation or the return:

| Action                                                   | Shipping reduction                                                                   | `adjustments[]`                                                                                                                                                    |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A shopper cancels the order with `cancelOmsOrder`        | Always requested, because no shipping is incurred for an order that wasn't fulfilled | `cancellation` for the items, and `delivery_charge_adjustment` for the shipping charge and its tax                                                                 |
| A shopper returns items with `returnOmsOrder`            | Never requested                                                                      | The return entries only. The shipping charge stays as it is, and there is no `delivery_charge_adjustment`.                                                         |
| A service rep cancels or returns items in Salesforce OMS | The rep decides for each action                                                      | With the reduction, the same entries that the action otherwise produces, plus a `delivery_charge_adjustment`. Without the reduction, no `delivery_charge_adjustment`. |

So a `delivery_charge_adjustment` after a return always comes from a service rep who reduced the
shipping charge manually in Salesforce OMS.

The `delivery_charge_adjustment` has only a `total`, which is the amount plus its tax, and no line
items, because it touches only the shipping charge. It keeps the sign from Salesforce OMS: a
reduction is negative. It is never part of the `cancellation` or the `refund`. Like all adjustments, it
doesn't change the `fulfillment` and `total` amounts of the update, which stay as placed.

## Event Batching and Timing

Salesforce OMS sends one event per line item. When a fulfillment order with three line items changes
to Fulfilled, B2C Commerce receives three events. To send the agent platform one update for that
action, B2C Commerce collects the order's events for 60 seconds after the first event arrives and
then sends one update.

The 60 seconds are fixed. Later events of the same order don't extend them. Shipments and
cancellations or returns are collected **separately**. If a shipment and a cancellation of the same
order happen within the same 60 seconds, the agent platform receives two updates. Each update still
contains the complete order.

If a single event changes both a canceled quantity and a shipped quantity, then B2C Commerce treats
it as a cancellation.

An order change can span several transactions in Salesforce OMS. For example, cancel one item at a
time. If all changes happen within the 60 seconds, then the agent platform receives one update. A
change after the 60 seconds sends the UCP order again.

## Related Reading

- [Order Post-Processing Events in the UCP Order Lifecycle](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md): how shipment, cancellation, and return updates reach the agent platform
- [How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md): how each update is assembled from the order document
- [Troubleshooting UCP Order Updates](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-troubleshooting.md): why an update didn't arrive, and how to check its content
