---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 360229d8c434fd8faa01da2e593247350dc70aa99247dff8c0c14ccd16988e9f
title: FirstBillPaymentSetupEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-firstbillpaymentsetupevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-firstbillpaymentsetupevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e0c36c602e11daa7190d8eb180555f5a88b6b8ff4d4da7fc865e14b7668e858
products:
  - Salesforce Platform
---

# FirstBillPaymentSetupEvent

Notifies subscribers when a first bill payment is set up. This object is available in API version 60.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Flows|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Processes|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|
|Streaming API (CometD)|![Yes](https://developer.salesforce.com/media/platform-events/checkmark_16.png)|

## Subscription Channel

`/event/`

## Event Delivery Allocation Enforced

Yes

## Special Access Rules

FirstBillPaymentSetupEvent is available when B2B Commerce or D2C Commerce is enabled in your org.

## Fields

### `CorrelationIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Correlation ID passed in the invocable action input.

### `ErrorCode`

**Type:** string

**Properties:** Nillable

**Description:** Error code for a failed first bill payment setup result.

### `ErrorMessage`

**Type:** string

**Properties:** Nillable

**Description:** Error message for a failed first bill payment setup result.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `IsSuccess`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** Required. Shows whether the first bill payment is successfully set up. The default value is `false`.

### `OrderSummaryId`

**Type:** reference

**Properties:** Nillable

**Description:** ID of the OrderSummary in the first bill payment setup process. This field is a relationship field.

**Relationship Name:** OrderSummary

**Relationship Type:** Lookup

**Refers To:** OrderSummary

### `ProcessingStage`

**Type:** picklist

**Properties:** Nillable, Restricted picklist

**Description:** Processing Stage Enum. Possible values are:

-   `BillingSchedulesCreation`
-   `FirstBillingRecovery`—Available in API version 63.0 and later.
-   `InvoiceGeneration`
-   `PaymentApplication`
-   `PaymentMethodAssociation`
-   `PreProcessing`

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RequestIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Request ID returned as an output of an invocable action.

