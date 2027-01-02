---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: deb4613ba4ce9049549b517b6e60645761bd7bed0de866c4429b4774d94bf634
title: PendingOrdSumProcEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-pendingordsumprocevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-pendingordsumprocevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3212ecad4ba98775bb3e2124a73db076f8e6dc98f9b01020e1f1355f88c117ba
products:
  - Salesforce Platform
---

# PendingOrdSumProcEvent

Notifies subscribers that a PendingOrderSummary record was processed. If the process succeeded, an OrderSummary was created and the PendingOrderSummary can be deleted. Use this event to trigger subscribers such as flows in your order workflow. This object is available in API version 56.0 and later.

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

`/event/PendingOrdSumProcEvent`

## Special Access Rules

PendingOrdSumProcEvent is available as part of Salesforce Order Management with the High Scale Orders feature.

## Event Delivery Allocation Enforced

No

## Fields

### `ErrorCode`

**Type:** string

**Properties:** Nillable

**Description:** If the OrderSummary creation returned an error, this field contains the error code.

### `ErrorMessage`

**Type:** string

**Properties:** Nillable

**Description:** If the OrderSummary creation returned an error, this field contains the error message.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `ExternalReferenceIdentifier`

**Type:** picklist

**Properties:** Defaulted on create

**Description:** Unique identifier copied from the PendingOrderSummary to the OrderSummary. This value is set to _B2C realm ID_ + "\_" + _B2C instance ID_ + "@" + _B2C Commerce catalog/domain ID_ + "@" + _B2C Commerce order number_.

### `IsSuccess`

**Type:** reference

**Properties:** Nillable

**Description:** Indicates whether the OrderSummary was created.

### `OrderSummaryId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the OrderSummary that was created from the PendingOrderSummary.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

