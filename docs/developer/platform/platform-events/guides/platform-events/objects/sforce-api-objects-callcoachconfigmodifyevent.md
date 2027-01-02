---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 39f677dbcafc0584ad764a4740725fe077c68e8e55817bbb75cd5beccb726c13
title: CallCoachConfigModifyEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-callcoachconfigmodifyevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-callcoachconfigmodifyevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f2c665a531f060d4d10647f407758dd5b8baa7b6c5c04b3664a10d44c5579bb0
products:
  - Salesforce Platform
---

# CallCoachConfigModifyEvent

Notifies subscribers of a Conversation Insights configuration change. This object is available in API version 49.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Processes|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/CallCoachConfigModifyEvent`

## Event Delivery Allocation Enforced

Yes

## Fields

### `ChangeType`

**Type:** picklist

**Properties:** Create, Restricted picklist

**Description:** The type of configuration change made. Possible values are `FEATURE`, `OTHER`, `PROVIDER`, or `USER`.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message. Available in API version 52.0 and later.

### `OrganizationId`

**Type:** string

**Properties:** Create

**Description:** The ID of the Salesforce org with the related change.

### `ProviderIdChange`

**Type:** string

**Properties:** Create, Nillable

**Description:** The ID of the provider related to the change.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

