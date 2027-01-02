---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6fb8831332b91417987933fc462c9d1f6153058dcfe7e5e6ad2385683854639
title: OrderSummaryCreatedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-ordersummarycreatedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-ordersummarycreatedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b849531a47dd90f9f3177e6237b6c8b48f5788d01b6a1766f4687ee11eac0c45
products:
  - Salesforce Platform
---

# OrderSummaryCreatedEvent

Notifies subscribers of the creation of an order summary record. Use this event to trigger flows and processes in your order workflow. This object is available in API version 48.0 and later.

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

`/event/OrderSummaryCreatedEvent`

## Event Delivery Allocation Enforced

No

## Special Access Rules

OrderSummaryCreatedEvent is available as part of Salesforce Order Management.

## Fields

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message. This field is available in API version 52.0 and later.

### `OrderId`

**Type:** reference

**Properties:** Nillable

**Description:** ID of the original order associated with the created OrderSummary.

### `OrderSummaryId`

**Type:** reference

**Properties:** Nillable

**Description:** ID of the created OrderSummary

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

