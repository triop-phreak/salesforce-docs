---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a85438f6a93ad0a4f0590ee1ddbc97f353ebe213bc6e4e947c39d3c560d7c7c4
title: FulfillOrdItemQtyChgEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-fulfillorditemqtychgevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-fulfillorditemqtychgevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1193fd7929dd9b58fcf61559b676aec0a05819c20f42d4620b19f1fa1414e837
products:
  - Salesforce Platform
---

# FulfillOrdItemQtyChgEvent

Notifies subscribers of changes to the quantity of a fulfillment order line item record. Use this event to trigger flows and processes in your order workflow. This object is available in API version 53.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Processes|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/FulfillOrdItemQtyChgEvent`

## Event Delivery Allocation Enforced

No

## Special Access Rules

FulfillOrdItemQtyChgEvent is available as part of Salesforce Order Management.

## Fields

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `FulfillmentOrderLineItemId`

**Type:** reference

**Properties:** Nillable

**Description:** ID of the FulfillmentOrderLineItem whose quantity changed. This value is functionally required, but is nillable because fulfillment order line item records can be deleted to comply with data protection and privacy requirements.

### `NewQuantity`

**Type:** double

**Properties:** None

**Description:** Required. The new value of the Quantity field on the FulfillmentOrderLineItem.

### `OldQuantity`

**Type:** double

**Properties:** None

**Description:** The previous value of the Quantity field on the FulfillmentOrderLineItem.

### `OrderItemSummaryId`

**Type:** reference

**Properties:** Nillable

**Description:** ID of the OrderItemSummary associated with the FulfillmentOrderLineItem.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

