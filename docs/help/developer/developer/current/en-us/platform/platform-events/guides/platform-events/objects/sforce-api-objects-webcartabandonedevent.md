---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5599063591a3e9daa57c185aceb617ae3ec460a786e726898b4d7da36381411e
title: WebCartAbandonedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-webcartabandonedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-webcartabandonedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03e187d4ae9564aaea69b7439fac68b9c12f96220530ab57ff14557022ba928e
products:
  - Salesforce Platform
---

# WebCartAbandonedEvent

Notifies subscribers of an abandoned cart. This object is available in API version 63.0 and later.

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

`/event/WebCartAbandonedEvent`

## Event Delivery Allocation Enforced

No

## Special Access Rules

WebCartAbandonedEvent is available only if the B2B or B2C Commerce license is enabled.

## Fields

### `ContactDetails`

**Type:** textarea

**Properties:** Nillable

**Description:** The contact details of the shopper in JSON format. Contains email address, contact ID, and device ID properties.

**Example:** Registered shopper:

```jsonlanguage-json
{ "emailAddress" : "user@example.com" , "contactId" : "003XXXXXXXXXXXX" , "deviceId" : null }
```

**Example:** Guest shopper:

```jsonlanguage-json
{ "emailAddress" : "user@example.com" , "contactId" : null , "deviceId" : "e8fd7b07-463a-4658-b440-9ef3e4b5fa91" }
```

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `Individual`

**Type:** string

**Properties:** Nillable

**Description:** The individual ID of the shopper. For registered shoppers, it's stored as contactId in `contactDetails.contactId`. For guest shoppers, it's stored as guestUuid in `contactDetails.deviceId`.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `WebCartId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the cart. This field is a relationship field.

**Relationship Name:** WebCart

**Refers To:** WebCart

### `WebStoreId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the store. This field is a relationship field.

**Relationship Name:** WebStore

**Refers To:** WebStore

