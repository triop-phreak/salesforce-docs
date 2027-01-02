---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36808ddd01f1262465c0d8a023b953b5bea1f047de790e5d9f010a6b5c6621e6
title: CreateAssetOrderDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-createassetorderdtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-createassetorderdtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bba6c1d91d5581c9f24475435a8c6fd9c95ad7e5958645d1be6060acef085f7b
products:
  - Salesforce Platform
---

# CreateAssetOrderDtlEvent

Contains information about an attempt to create or update an asset as a result of `/actions/standard/createOrUpdateAssetFromOrder`. If the request was successful, the event shows information about the asset. If the request failed, the event shows error information. This object is included in an `CreateAssetOrderEvent` message. You can't subscribe to `CreateAssetOrderDtlEvent` directly. This object is available in API version 55.0 and later.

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

`/event/CreateAssetOrderDtlEvent`

## Special Access Rules

This object is available if Revenue Cloud is installed in your org. Users must have Read access on this event to receive or view event notifications.

## Fields

### `AssetId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the asset that was created or updated. This field is a relationship field.

**Relationship Name:** Asset

**Relationship Type:** Lookup

**Refers To:** Asset

### `ErrorCode`

**Type:** string

**Properties:** Nillable

**Description:** Reference code for the type of error that occurred.

### `ErrorMessage`

**Type:** string

**Properties:** Nillable

**Description:** Information about the error that occurred after the request was made.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `IsSuccess`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** Indicates whether the request to create the asset for the order item was successful (true) or not (false). The default value is `false`. Available in API version 61.0 and later.

### `OrderItemId`

**Type:** reference

**Description:** The ID of the order item used in the request. Available in API version 61.0 and later. This field is a relationship field.

**Relationship Name:** OrderItem

**Relationship Type:** Lookup

**Refers To:** OrderItem

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

