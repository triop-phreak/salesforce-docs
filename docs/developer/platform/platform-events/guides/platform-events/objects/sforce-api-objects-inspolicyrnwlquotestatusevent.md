---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efce6c6f91faef8dd14ca605a7d6491b0906f9547b759427544262e2f20ed097
title: InsPolicyRnwlQuoteStatusEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-inspolicyrnwlquotestatusevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-inspolicyrnwlquotestatusevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cfda07cb1d3f1d491096d7280f859df934266f696876e85dc3ab9c111720e636
products:
  - Salesforce Platform
---

# InsPolicyRnwlQuoteStatusEvent

Notifies subscribers of the status of a renewal quote during the policy renewal process. This object is available in API version 64.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Pub/Sub API|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/InsPolicyRnwlQuoteStatusEvent`

## Event Delivery Allocation Enforced

Yes

## Fields

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `InsurancePolicyIdentifier`

**Type:** string

**Properties:** Create, Nillable

**Description:** The ID of the policy being renewed.

### `JobIdentifier`

**Type:** string

**Properties:** Create, Nillable

**Description:** The ID of the job that triggered this event.

### `QuoteIdentifier`

**Type:** string

**Properties:** Create, Nillable

**Description:** The ID of the renewal quote.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `Status`

**Type:** picklist

**Properties:** Create, Restricted picklist

**Description:** The status of the renewal quote event. Possible values are `Failure`, or `Success`.

