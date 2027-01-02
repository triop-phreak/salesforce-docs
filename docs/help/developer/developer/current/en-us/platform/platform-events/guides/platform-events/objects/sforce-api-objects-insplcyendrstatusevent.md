---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fde21a71e5363eb488de0632272650e20aad7e6db275884843dd211a9be22e3
title: InsPlcyEndrStatusEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-insplcyendrstatusevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-insplcyendrstatusevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0dfde184185b83a7db6f1ef48b3f672a8690d5fb9c8c5d0732d3374817777ec1
products:
  - Salesforce Platform
---

# InsPlcyEndrStatusEvent

Notifies subscribers of the status of the insurance policy endorsement. This object is available in API version 65.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Processes|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/InsPlcyEndrStatusEvent`

## Event Delivery Allocation Enforced

Yes

## Fields

### `AdditionalInformation`

**Type:** textarea

**Properties:** Create, Nillable

**Description:** Additional details from the policy endorsement service, such as error messages.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `JobIdentifier`

**Type:** string

**Properties:** Create, Nillable

**Description:** ID of the job that triggered this event.

### `LatestEndorsedPolicy`

**Type:** string

**Properties:** Create, Nillable

**Description:** The latest policy version created by the endorsement service.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `SourcePolicy`

**Type:** string

**Properties:** Create, Nillable

**Description:** The policy record being endorsed.

### `Status`

**Type:** picklist

**Properties:** Create, Restricted picklist

**Description:** The status of the policy endorsement event. Possible values are `Failure`, or `Success`.

### `Type`

**Type:** picklist

**Properties:** Create, Restricted picklist

**Description:** Specifies the type of endorsement. Possible values are `Mid-Term Endorsement`, or `Out-of-Sequence Endorsement`.

