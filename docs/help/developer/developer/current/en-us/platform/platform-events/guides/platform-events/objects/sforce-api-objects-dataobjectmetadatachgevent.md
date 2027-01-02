---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 303cc49b5d96f96a5f504ceae2f7f54c7b04d9e74df2d47da116755c0d50ac8d
title: DataObjectMetadataChgEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-dataobjectmetadatachgevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-dataobjectmetadatachgevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f95c05597a1a46fa482c466814a0085a84aac7fd0b86a46a859f5ec63f3c14f4
products:
  - Salesforce Platform
---

# DataObjectMetadataChgEvent

Notifies subscribers of a metadata change within Data Cloud for these objects: Data Lake, Data Model, and Calculated Insight. This object is available in API version 53.0 and later.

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

`/event/DataObjectMetadataChgEvent`

## Special Access Rules

DataObjectMetadataChgEvent is available only if Data Cloud is enabled.

## Event Delivery Allocation Enforced

Yes

## Fields

### `CurrentValue`

**Type:** textarea

**Properties:** Nillable

**Description:** The serialized schema of the current metadata.

### `EventCreationDate`

**Type:** dateTime

**Properties:** Nillable

**Description:** The date and time when the event occurred.

### `EventPublishDate`

**Type:** dateTime

**Properties:** Nillable

**Description:** The date and time when the event published.

### `EventType`

**Type:** string

**Properties:** Nillable

**Description:** The type of event that occurred.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `PreviousValue`

**Type:** textarea

**Properties:** Nillable

**Description:** The serialized schema of the metadata before the change.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `SchemaVersion`

**Type:** string

**Properties:** Nillable

**Description:** The version of the event schema.

### `SourceTableDeveloperName`

**Type:** string

**Properties:** Nillable

**Description:** The source entity name on which the metadata change has occurred.

### `Trigger`

**Type:** string

**Properties:** Nillable

**Description:** The trigger data definition language type that caused the event. Examples: DELETE, INSERT, or UPDATE

