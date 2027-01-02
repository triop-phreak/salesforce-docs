---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 932c691b33e10240ede012b822952df1699e49bbf3ec3bd30dd8f0dd2867b2ee
title: OrderSumStatusChangedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-ordersumstatuschangedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-ordersumstatuschangedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 86e6e257d967006a109383f38376287993e9dd88309442e7179e5580f935767d
products:
  - Salesforce Platform
---

# OrderSumStatusChangedEvent

Notifies subscribers of changes to the status of an order summary record. Use this event to trigger subscribers such as flows in your order workflow. This object is available in API version 48.0 and later.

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

`/event/OrderSumStatusChangedEvent`

## Event Delivery Allocation Enforced

No

## Special Access Rules

OrderSumStatusChangedEvent is available as part of Salesforce Order Management.

## Fields

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message. This field is available in API version 52.0 and later.

### `NewStatus`

**Type:** picklist

**Properties:** Defaulted on create, Nillable

**Description:** Required. The new value of the Status field on the OrderSummary. Possible values are based on the OrderSummary statuses defined in your org. The default value is `Created`.

### `OldStatus`

**Type:** picklist

**Properties:** Defaulted on create, Nillable

**Description:** Required. The previous value of the Status field on the OrderSummary. Possible values are based on the OrderSummary statuses defined in your org. The default value is `Created`.

### `OrderId`

**Type:** reference

**Properties:** Nillable

**Description:** ID of the original order associated with the OrderSummary. This field is a relationship field.

**Relationship Name:** Order

**Relationship Type:** Lookup

**Refers To:** Order

### `OrderSummaryId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the OrderSummary that changed. This value is functionally required, but is nillable because order summary records can be deleted to comply with data protection and privacy requirements. This field is a relationship field.

**Relationship Name:** OrderSummary

**Relationship Type:** Lookup

**Refers To:** OrderSummary

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

