---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b6930ed319acfd41d3bfe64df84ee7e274c72cdb62d46d236a5a5f3b1182c8b
title: ExtlRecShrResultEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-extlrecshrresultevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-extlrecshrresultevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c1e7bf4fcd991fc2d2115cfa3cbabc9e072b43e6d0ca9a3b0461c994a9d9fd2
products:
  - Salesforce Platform
---

# ExtlRecShrResultEvent

Tracks the data and the result of the export or update of the external record share published between a vendor and partner system for Partner Connect. This object is available in API version 62.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers| |
|Flows| |
|Processes| |
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/ExtlRecShrResultEvent`

## Event Delivery Allocation Enforced

No

## Special Access Rules

To see this object, enable Partner Connect or Partner Connect for Vendors in Setup. See [Set Up Partner Connect as a Partner](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_partner_parent.htm&type=5) and [Set Up Partner Connect as a Vendor](https://help.salesforce.com/s/articleView?id=slack.prm_pc_setup_vendor_parent.htm&type=5) in *Salesforce Help*.

## Fields

### `EventType`

**Type:** picklist

**Properties:** Create, Restricted picklist

**Description:** Event type of the external record share update or the result of an update or export. Possible values are: Values are `RecordDataResult` or `RecordDataUpdate`.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `ObjectData`

**Type:** textarea

**Properties:** Create, Nillable

**Description:** Data of fields and field values of the records included in this update or result of this update or export.

### `PublishingSystem`

**Type:** string

**Properties:** Create, Nillable

**Description:** ID of the system publishing the record update or result of an update or export. If the system is a Salesforce org, this value is the org ID. The vendor system is always a Salesforce org.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

