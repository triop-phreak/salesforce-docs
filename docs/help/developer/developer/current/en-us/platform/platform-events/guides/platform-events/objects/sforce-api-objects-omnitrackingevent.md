---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1bda4ad9af0d3a1234310caeeb4b14c9d17bf3ca6d4c1049aa48add8291d5e08
title: OmniTrackingEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-omnitrackingevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-omnitrackingevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a43c9ba35c7825e0e9232b5d2affdd3ca4a75088215cbeb5857891b4e4ae187a
products:
  - Salesforce Platform
---

# OmniTrackingEvent

Notifies subscribers about a user interaction with a FlexCard or OmniScript that's tracked for OmniAnalytics. This object is available in API version 60.0 and later.

**note:** This platform event is part of OmniStudio Standard, not OmniStudio for Vlocity.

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

`/event/OmniTrackingEvent`

## Special Access Rules

Using OmniAnalytics requires having an OmniStudio license and enabling OmniAnalytics in Setup.

## Event Delivery Allocation Enforced

Yes

## Fields

### `ActionContainerName`

**Type:** string

**Properties:** Nillable

**Description:** The full name of the FlexCard or OmniScript for which user interactions are tracked.

### `ComponentType`

**Type:** picklist

**Properties:** Restricted picklist

**Description:** Required. The type of component for which user interactions are tracked. Possible values are:

-   `Flexcard`—A context-sensitive display of Salesforce data and clickable actions.
-   `Omniscript`—A multi-page wizard that guides a user through a business process.

### `EventName`

**Type:** string

**Properties:** None

**Description:** Required. The name of the user interaction or user inferface response, such as `Card Load`, `Card Unload`, or `UI Action`.

### `EventPayload`

**Type:** textarea

**Properties:** None

**Description:** Required. The request payload sent for the user interaction, which typically includes data from the FlexCard or OmniScript.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `Timestamp`

**Type:** dateTime

**Properties:** None

**Description:** Required. The timestamp indicating when the event occurred.

### `TrackingCategory`

**Type:** string

**Properties:** None

**Description:** Required. A category for this event and other events with a similar business purpose.

### `TrackingGroup`

**Type:** string

**Properties:** None

**Description:** Required. The name of the related OmniTrackingGroup object.

