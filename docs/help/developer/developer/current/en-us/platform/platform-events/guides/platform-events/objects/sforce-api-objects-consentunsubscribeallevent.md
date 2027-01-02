---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0ec238c980ef04e8f70f0632ac57318c9b07329ee7803c7c2a7082ce697b966
title: ConsentUnsubscribeAllEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-consentunsubscribeallevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-consentunsubscribeallevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 479b4d0d3553951e033a1e7717e95a9a8f2550663501064281f1b445c510fb6b
products:
  - Salesforce Platform
---

# ConsentUnsubscribeAllEvent

Notifies subscribers when a user unsubscribes from all communications on a preference form created in Preference Manager. This object is available in API version 60.0 and later.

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

`/event/ConsentUnsubscribeAllEvent`

## Event Delivery Allocation Enforced

Yes

## Special Access Rules

This object is available for users with the Privacy Center license and the Manage Preference Manager user permission.

## Fields

### `EventDetails`

**Type:** textarea

**Properties:** Create

**Description:** JSON text that contains the details for the unsubscribe all event, such as the timestamp for when the event happened.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

