---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1924807872a4d24fcfe588d68e5d2ee662fb8769215bda31324b5bb8f75615aa
title: AssetCancelInitiatedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-assetcancelinitiatedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-assetcancelinitiatedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ab2f4e0f98b1bf1848dc14ba9536fa4fb3e190523ef651a383b460ecf868964
products:
  - Salesforce Platform
---

# AssetCancelInitiatedEvent

Notifies subscribers when the process started by the `/asset-management/assets/collection/actions/initiate-cancellation` process is complete. If the process is successful, use this event to learn about the cancellation order that was created. If the process isn't successful, use the RevenueTransactionErrorLog records to learn about the errors and how to fix them. This object is available in API version 55.0 and later.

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

`/event/AssetCancelInitiatedEvent`

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available when Subscription Management is enabled.

## Fields

### `AssetCancelErrorDetailEvents`

**Type:** [AssetCancelErrorDtlEvent[]](sforce-api-objects-assetcancelerrordtlevent.md)

**Properties:** Nillable

**Description:** Contains a list of error messages and error codes if the request failed. This field is available in API versions 55.0 and 56.0 only.

### `CancellationRecordId`

**Type:** string

**Properties:** Nillable

**Description:** The ID of the cancellation record; for example, the cancellation order. If the process failed, this field is null.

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

**Description:** `true` if errors occurred during the processing; otherwise `false`.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RequestIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID returned in the `/asset-management/assets/collection/actions/initiate-cancellation` response. Use this ID to identify the event for a specific request.

