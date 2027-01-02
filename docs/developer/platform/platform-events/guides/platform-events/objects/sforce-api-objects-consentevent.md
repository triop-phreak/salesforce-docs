---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3a24e0ee92ab9d52d9b15b03e47c92ed579e5d007c76a071dd515f415c7f68c
title: ConsentEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-consentevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-consentevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79bfde381f7c3024ddce3b07b71f0bbeb147c9993370676c910f85d6c070c8cf
products:
  - Salesforce Platform
---

# ConsentEvent

Notifies subscribers of changes to consent fields or contact information on all core objects. This object is available in API version 50.0 and later.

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

`/event/ConsentEvent`

## Special Access Rules

Users with ReadAllData or PrivacyDataAccess permissions have read access.

## Event Delivery Allocation Enforced

Yes

## Fields

### `AssociatedIds`

**Type:** string

**Properties:** Nillable

**Description:** A list of IDs associated with the changed record. Possible IDs are:

Possible values:

-   `globalPartyId`
-   `individual`
-   `lead`
-   `contact`
-   `personAccount`
-   `user`
-   `contactPoint`
-   `contactPointConsent`
-   `contactPointTypeConsent`

### `ChangeInitiator`

**Type:** string

**Properties:** Nillable

**Description:** The ID of the user who changed the record.

### `ChangeTimestamp`

**Type:** dateTime

**Properties:** Nillable

**Description:** Indicates the date and time the change event occurred.

### `ChangeType`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** Indicates the type of change made to the record. Possible values are `Create`, `Delete`, `Undelete`, `Unknown`, or `Update`.

### `ConsentCaptureSource`

**Type:** string

**Properties:** Nillable

**Description:** Indicates how consent was captured. For example, if the ConsentCaptureType is a website, the ConsentCaptureSource is the website URL.

### `ConsentCaptureType`

**Type:** string

**Properties:** Nillable

**Description:** Indicates the type of source consent was captured through. For example, a website or online form.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message. This field is available in API version 52.0 and later.

### `NewValues`

**Type:** string

**Properties:** Nillable

**Description:** Indicates new values that were added to the object, if relevant.

### `ObjectName`

**Type:** string

**Properties:** Nillable

**Description:** The name of the object for which the change event was captured.

### `RecordId`

**Type:** string

**Properties:** Nillable

**Description:** The ID of the record that was changed.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

