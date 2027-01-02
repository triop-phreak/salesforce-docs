---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b6045a0a8b416e85bcaa0959e7a6660dc34a7570319c52649f17d62b1cf43b6
title: ServiceAppointmentEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-serviceappointmentevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-serviceappointmentevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60d476a80b1bc893982be49b7efcf978afb5ffc329fdbb5021ac1b1ed522d4dd
products:
  - Salesforce Platform
---

# ServiceAppointmentEvent

Notifies subscribers of the service appointment details that are generated from the event platform. This object is available in API version 59.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Flows| |
|Processes| |
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/ServiceAppointmentEvent`

## Special Access Rules

This object is available when Salesforce Scheduler is enabled.

## Fields

### `AsgnRsrcApptSchdDtlEvent`

**Type:** [AsgnRsrcApptSchdEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-asgnrsrcapptschdevent.md)[]

**Properties:** Nillable

**Description:** One or multiple assigned resource records related to the scheduler appointment event.

### `ChangeType`

**Type:** string

**Properties:** Nillable

**Description:** The operation that caused the change. For example: CREATE, UPDATE, DELETE.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `ServiceApptSchduleEvent`

**Type:** [SvcApptSchdEvent](https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-svcapptschdevent.md)[]

**Properties:** Nillable

**Description:** The service appointment related to the scheduler appointment event.

