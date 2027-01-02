---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e89dd278eea2deda37bd945da56d1e9254d31e1afac322216d3ffa770ca3789
title: WebStoreUserCreatedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-webstoreusercreatedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-webstoreusercreatedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba622448ef8a39365739345bfb297f7732d323ef57ad15017b345146624a3e3c
products:
  - Salesforce Platform
---

# WebStoreUserCreatedEvent

Notifies subscribers of the creation of a new user for a WebStore. This object is available in API version 59.0 and later.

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

`/event/WebStoreUserCreatedEvent`

## Special Access Rules

WebStoreUserCreatedEvent is available only if the B2B or B2C Commerce license is enabled.

## Fields

### `ActionSource`

**Type:** picklist

**Properties:** Restricted picklist

**Description:** The source of the published event. Possible values are:

-   `InviteToReorderPortal`
-   `Others`
-   `UserRegistration`—Available in API version 64.0 and later.

### `AddedById`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the user who invited the new user to the WebStore. This field is a relationship field.

**Relationship Name:** AddedBy

**Relationship Type:** Lookup

**Refers To:** User

### `AddedUserId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the user created for the WebStore. This field is a relationship field.

**Relationship Name:** AddedUser

**Relationship Type:** Lookup

**Refers To:** User

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `WebStoreId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the WebStore. This field is a relationship field.

**Relationship Name:** WebStore

**Relationship Type:** Lookup

**Refers To:** WebStore

