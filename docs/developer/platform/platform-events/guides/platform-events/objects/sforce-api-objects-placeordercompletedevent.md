---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85ee910d6a95c1d8af7c55f97a55c59c55669bbfc86be892155371f97de85b82
title: PlaceOrderCompletedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-placeordercompletedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-placeordercompletedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a77a27b5db6f07bb7a063c33db0308758d74c83a610014f5689410b020b16050
products:
  - Salesforce Platform
---

# PlaceOrderCompletedEvent

Notifies subscribers of an order being created or updated by invoking the Place Order API or the Place Sales Transaction API. This object is available in API version 63.0 and later.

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

`/event/PlaceOrderCompletedEvent`

## Event Delivery Allocation Enforced

Yes

## Fields

### `AppUsageTypes`

**Type:** string

**Properties:** Nillable

**Description:** Tag that represents the application that's using the order and determines how an order is processed. For example, the `AppUsageTypes` field value for Revenue Cloud orders is `RevenueLifecycleManagement`.

### `CorrelationIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Reserved for future use.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `HasErrors`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** Indicates whether errors occurred when creating or updating the order (`true`) or not (`false`). The default value is `false`.

### `OrderId`

**Type:** reference

**Properties:** Nillable

**Description:** ID of the order record. This field is a relationship field.

**Relationship Name:** Order

**Refers To:** Order

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RequestIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** ID of the request that triggered the event.

