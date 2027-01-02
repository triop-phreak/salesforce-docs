---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d8b73c90d379d22bf3579e2bd2b30e772e933d991fe6cf7f88f88d10222aecc9
title: AssetRenewInitiatedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-assetrenewinitiatedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-assetrenewinitiatedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0bd97397e10514378fdcddd65411e3f256b0814bc65eb8e3671f11375bab5058
products:
  - Salesforce Platform
---

# AssetRenewInitiatedEvent

Notifies subscribers when the process started by the `/asset-management/assets/collection/actions/initiate-renew` REST request is complete. If the process is successful, use this event to learn about the renewal order that was created. If the process isn't successful, use the RevenueTransactionErrorLog records to learn about the errors and how to fix them. This object is available in API version 55.0 and later.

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

`/event/AssetRenewInitiatedEvent`

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available when Subscription Management is enabled.

## Fields

### `AssetRenewErrorDetailEvents`

**Type:** [AssetRenewErrorDtlEvent[]](sforce-api-objects-assetrenewerrordtlevent.md)

**Properties:** Nillable

**Description:** Contains a list of error messages and error codes if the request failed. This field is available in API versions 55.0 and 56.0 only.

### `CorrelationIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Reserved for future use.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `HasErrors`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** Contains `true` if errors occurred during the process; otherwise `false`. The default value is `false`.

### `RenewalRecordId`

**Type:** string

**Properties:** Nillable

**Description:** The ID of the renewal record; for example, the renewal order. If the process failed, this field is null.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RequestIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID returned in the `requestIdentifier` parameter in the `/asset-management/assets/collection/actions/initiate-renew` response. Use this ID to identify the event for a specific request.

