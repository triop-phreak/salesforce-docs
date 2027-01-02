---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6cb08f29a3e09abc5321ec475d1641508331f4fe0adc195d9a97f354853590c
title: Troubleshooting UCP Order Updates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/ucp/ucp-order-troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39d7daa66eb9add78c76e0fb0028a3744e10fbce4439e313e33762605d0564b0
products:
  - B2C Commerce
---
# Troubleshooting UCP Order Updates

Every time an order changes, B2C Commerce builds a **UCP order event** from your order data and
delivers it asynchronously to the agent platform. This page covers both ways to run orders:
**Salesforce OMS** and a **third-party OMS**. Rows that apply to only one of them are marked. You can
follow a UCP order event yourself, from the signal to the delivery, with the log category and the
hooks described on this page. The **payload** is the JSON body of the UCP order event, as it appears in
the log. The log lines call a UCP order event an "update".

**note:** This page applies only to orders that were placed through a UCP channel. Orders of other channels send no UCP order events, so there is nothing to troubleshoot for them.

To learn how the UCP order is built, see
[How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md).
For the lifecycle, see
[Order Post-Processing Events in the UCP Order Lifecycle](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md).

## The Update Log

B2C Commerce writes one line per outcome of a UCP order event. Every line starts with `UCP order update:`
followed by `key='value'` pairs. Keys may be added, so parse the lines by key and not by position.

| Where                                                | What it logs                                                                                                                                                               | Configuration                  |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| Public log (INFO, WARN, ERROR)                       | **Skipped** UCP order events, **failed** UCP order events, and UCP order events that are **retried** because your `sfcc.app.oms.order.retrieve` hook had a temporary error | Always on                      |
| Custom log category `custom.order.update.ucp`, INFO  | UCP order events **delivered to UCP**                                                                                                                                      | Turn on in Custom Log Settings |
| Custom log category `custom.order.update.ucp`, DEBUG | More details, such as the **payload** that was sent. Shopper data such as names, street lines, postal codes, and phone numbers is replaced with `***`.                     | Turn on in Custom Log Settings |

You can turn on the logging on every instance type, including production. Open
**Administration > Operations > Custom Log Settings** in Business Manager, add `order.update.ucp` to
the **Custom Log Categories** with the level `DEBUG`, and save. The level `DEBUG` includes the `INFO`
lines.

Don't leave the category on in production all the time. Every UCP order event writes several
entries, and the `payload` line is large, so your logs fill up quickly and become hard to read. Turn
it on when you investigate an order, and turn it off again afterwards.

### The Lines

| Line                                                              | Level                 | Meaning                                                                                                                                                                                                                                                                       |
| ----------------------------------------------------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `outcome='payload' orderNo siteId payload`                        | DEBUG                 | The payload as it is signed and sent, after your `sfcc.ucp.orderWebhook.v1.modifyEventPayload` hook ran. Names, street lines, postal codes, phone numbers, free text (`description`, `display_text`), and the permalink are replaced with `***`. The payload is cut at 32 KB. |
| `outcome='delivered' orderNo siteId`                              | INFO                  | The agent platform accepted the UCP order event.                                                                                                                                                                                                                              |
| `outcome='skipped' ... reason='...'`                              | DEBUG, WARN, or ERROR | The UCP order event is dropped and not retried. See [Skipped UCP order events](#skipped-ucp-order-events).                                                                                                                                                                    |
| `outcome='failed' ... error='...'` or `httpStatus='...'`          | WARN                  | The UCP order event could not be delivered. It is retried. See [Failed deliveries](#failed-deliveries).                                                                                                                                                                       |
| `outcome='retry' ... reason='hook_failed' hook='...' cause='...'` | WARN                  | Your `sfcc.app.oms.order.retrieve` hook had a temporary error, and the UCP order event is retried. The `cause` names the error, see [Failed Hooks](#failed-hooks).                                                                                                            |

A **skipped** UCP order event is dropped. A **failed** UCP order event is retried for about 30 minutes,
with longer waits between the attempts, so the same order can log several `failed` lines before one
`delivered` line. Then the UCP order event is dropped. No line shows the drop. You see it this way:
the last line of the order is `failed`, and no `delivered` line follows within about 30 minutes.

## Find Out Why a UCP Order Event Did Not Arrive at the Agent Platform

Search the log for the order number: `orderNo='<your order number>'`. Then look at the **last** line.

### Skipped UCP Order Events

| `reason`                      | Level | Cause and fix                                                                                                                                                                                                                                                               |
| ----------------------------- | ----- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `not_configured`              | WARN  | The site has no UCP configuration. Configure the UCP channel for the site.                                                                                                                                                                                                  |
| `not_enabled`                 | WARN  | UCP is configured but not enabled for the site. Enable it.                                                                                                                                                                                                                  |
| `site_not_found`              | WARN  | The site ID of the UCP order event doesn't exist. Check the `siteId` of your signal.                                                                                                                                                                                        |
| `no_webhook_url`              | WARN  | There is no webhook URL for the order. The agent platform's profile has none, and no override is configured.                                                                                                                                                                |
| `order_not_retrieved_by_hook` | WARN  | Third-party OMS: your `retrieve` hook returned no order. It returned a status that isn't `Status.OK`, which means that the order wasn't found, or the order it returned has no `site_id`. Check that the hook finds the order for the `orderNo` and `siteId` of the signal. |
| `not_supported`               | DEBUG | Third-party OMS: the lookup of the order returned a result that this path doesn't expect. This isn't expected to happen. If it does, contact Salesforce support.                                                                                                            |
| `hook_failed`                 | ERROR | One of your hooks failed and the UCP order event is dropped. See [Failed Hooks](#failed-hooks).                                                                                                                                                                             |

### Failed Deliveries

Every answer that isn't `2xx` is retried for about 30 minutes, see above.

| `error` / `httpStatus`                      | Cause and fix                                                                                                                                                                                                                                       |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `httpStatus='4xx'`                          | The agent platform rejected the UCP order event. The line has only the status code. If your `sfcc.ucp.orderWebhook.v1.modifyEventPayload` hook changes the payload, check these changes first. The same payload is rejected again with every retry. |
| `httpStatus='5xx'`, `timeout`, `connection` | The agent platform had a problem, didn't answer in time, or the connection broke. Nothing to fix.                                                                                                                                                   |
| `no_signing_key`, `request_signing`         | The UCP setup of the site is not complete or not correct. Contact Salesforce support. A retry doesn't fix it.                                                                                                                                       |

If the same line comes back for many orders, contact Salesforce support.

### Failed Hooks

A failed hook of your code is not a `failed` delivery, because a delivery wasn't tried. The line shows
which hook failed and why:

`UCP order update: outcome='skipped' orderNo='...' siteId='...' reason='hook_failed' hook='<extension point>' cause='...'`

| `hook`                                        | `cause`                                                                                            | Fix                                                                                          |
| --------------------------------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `sfcc.ucp.orderWebhook.v1.modifyEventPayload` | `returned error status <code>`, with the message of the status if there is one                     | Return `Status.OK` from your hook.                                                           |
| `sfcc.ucp.orderWebhook.v1.modifyEventPayload` | `changed an identity field`                                                                        | Remove the change of `id`, `checkoutId`, or `eventId`.                                       |
| any hook                                      | `threw an exception`                                                                               | Fix the script. The message and the stack trace of the script are in the custom log `hooks`. |
| `sfcc.ucp.orderWebhook.v1.modifyEventPayload` | `timed out`                                                                                        | Make the hook faster. Don't call your OMS from this hook.                                    |
| your `retrieve` hook                          | A text that names the problem of the order, for example, `the order has a value of the wrong type` | Fix the order data that the hook returns.                                                    |

These UCP order events are dropped and not retried, because the same hook fails again. Send a new signal after
you fix the hook.

A `retrieve` hook that returns a status that isn't `Status.OK` is **not** a failed hook. It tells
B2C Commerce that the hook didn't find the order, for example, `Status.ERROR`. The UCP order event is skipped
with `reason='order_not_retrieved_by_hook'`, see the table above. It is not a failed delivery, and it
isn't retried.

A `sfcc.app.oms.order.retrieve` hook can also have a temporary error. Then the line has
`outcome='retry'`, and the UCP order event is tried again a limited number of times. A timeout of
this hook is always a temporary error. The `cause` is one of these:

- `timed out`: the hook, or a call of the hook, took too long.
- `hook unavailable`: B2C Commerce stopped calling the hook for a short time after repeated failures.
- `connection failed`: the hook didn't reach your system.

### Nothing Is Logged

If you can't find any line for the order, the UCP order event did not get that far:

- **Third-party OMS:** the signal didn't reach B2C Commerce. `oms-status-events` returns `409` when
  the OMS integration isn't active for the site (the OMS App Hooks toggle is off or not all hooks are
  registered). `OrderMgr.emitOmsStatusEvent` throws when it is called inside a transaction or without
  a site context. Check the response or the exception.
- **Salesforce OMS:** only an increase of `QuantityFulfilled`, `QuantityDelivered`, `QuantityCanceled`,
  or `QuantityReturned`, or a change of `QuantityReturnInitiated`, sends a UCP order event, and it
  waits 60 seconds to collect the events of the order. See
  [UCP Order Updates from Salesforce Order Management](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-salesforce-oms-order-updates.md).
- The order may not belong to a UCP channel. Those orders send no UCP order events and write no lines.

## Check the Content of a UCP Order Event

When the UCP order event arrives but a fulfillment event or an adjustment is missing or wrong, compare the
`payload` line with the order document your `retrieve` hook returns. The payload is built only from
that document, so the cause is in one of two places:

| Symptom in the payload                                                | Look at                                                                                                                                                                                                                                                                                                                                                                                                             |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A `shipped` event is missing                                          | `omsData.shipments[]`: is the shipment returned, and does it have `shipment_items[]`?                                                                                                                                                                                                                                                                                                                               |
| A `delivered` event is missing                                        | `omsData.shipments[].actual_delivery_date`                                                                                                                                                                                                                                                                                                                                                                          |
| A line item is missing in an event, or fulfilled quantities are 0     | `product_item_id` of the shipment item must match an existing `product_items[].item_id`.                                                                                                                                                                                                                                                                                                                            |
| An earlier return or cancellation is gone                             | Your hook no longer returns it in `omsData.returns[]` or `omsData.changes[]`. Every UCP order event is built only from the current document.                                                                                                                                                                                                                                                                        |
| A `return` stays `pending`                                            | The `status` of the return is still open (`draft`, `activated`, `pending`), or the UCP order event ran before your OMS data changed. Update your data first, then send the signal.                                                                                                                                                                                                                                  |
| A refund is missing                                                   | The return item has no `change_id` that matches `omsData.changes[].id`, or the change has no `amount`. A change without an amount is not reported.                                                                                                                                                                                                                                                                  |
| A cancellation is split in several entries                            | The changes are more than 60 seconds apart, so they are separate events.                                                                                                                                                                                                                                                                                                                                            |
| An amount has the wrong sign                                          | B2C Commerce sets the sign from the type of the entry, and your values only provide the size. A cancellation and a refund are negative, a fee is positive. Only a `delivery_charge_adjustment` keeps the sign of your value. The receiver reads the sign from the value.                                                                                                                                            |
| A `return` is `completed`, but there is no refund                     | The refund exists only when the change has an `amount`, and the `completed` entry is added only together with its refund.                                                                                                                                                                                                                                                                                           |
| The order totals don't show the cancellation                          | The totals stay as placed. The reduction is in `adjustments[]`.                                                                                                                                                                                                                                                                                                                                                     |
| The totals of a line or of the order drift from the amounts as placed | The changes may not have been applied to the totals of the item. Your `retrieve` hook must return the **current** totals: lowered for every cancellation and return, and with the fees added to `order_total`. B2C Commerce adds the changes back to get the placed totals, so changes that weren't applied are counted twice. For a discounted line, also check the item and order discount amounts of the change. |
| An event appears twice                                                | You sent an event body to `oms-status-events` for a step that your `retrieve` hook also returns. Send the signal without a body.                                                                                                                                                                                                                                                                                    |

## Test on a Sandbox

The `payload` line is written only for a UCP order event that can be sent. The site needs the UCP
channel enabled and a webhook URL, which comes from the profile of the agent platform. B2C Commerce
creates the signing key. If a sandbox has no webhook URL, you see `no_webhook_url` and no `payload`
line. Once the site has a webhook URL, use this loop:

1. Turn on DEBUG for `order.update.ucp` in Custom Log Settings.
2. Change the data your `retrieve` hook reads, and commit it.
3. Send the signal: `POST .../oms-status-events` with an empty body, or
   `OrderMgr.emitOmsStatusEvent(orderNo)`.
4. Search the log for `orderNo='<your order number>'` and read the `payload` line.
5. Fix the `retrieve` hook, and send the signal again.

**Sending the signal again is the way to replay a UCP order event.** The payload is rebuilt from the current
document every time, so a new signal delivers the current state and doesn't duplicate any entries. It
carries the same entry IDs, so a receiver can replace its copy.

## Related Reading

- [How the UCP Order Is Built from the Shopper Order Document](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-built-from-shopper-order.md)
- [Order Post-Processing Events in the UCP Order Lifecycle](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-order-post-processing-events.md)
- [UCP Order Updates from Salesforce Order Management](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/ucp-salesforce-oms-order-updates.md)
