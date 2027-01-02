---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53252a0a783e1b63e7bd08f06c674d59d366e9ae8a8fee5999c50f82b9378a9e
title: InsPolicyRnwlStatusEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-inspolicyrnwlstatusevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-inspolicyrnwlstatusevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 73d7c19411a6d86b72c8c8fbfd5b776bd4d424e461a8a4e710cd6c594f6686bf
products:
  - Salesforce Platform
---

# InsPolicyRnwlStatusEvent

Notifies subscribers of the status of the policy renewal. This object is available in API version 64.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/InsPolicyRnwlStatusEvent`

## Event Delivery Allocation Enforced

Yes

## Fields

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `JobIdentifier`

**Type:** string

**Properties:** Create, Nillable

**Description:**

### `RenewedPolicyIdentifier`

**Type:** string

**Properties:** Create, Nillable

**Description:** The ID of the renewed policy.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `SourcePolicyIdentifier`

**Type:** string

**Properties:** Create, Nillable

**Description:** The ID of the policy being renewed.

### `Status`

**Type:** picklist

**Properties:** Create, Restricted picklist

**Description:** The status of the policy renewal event. Possible values are `Failure`, or `Success`.

