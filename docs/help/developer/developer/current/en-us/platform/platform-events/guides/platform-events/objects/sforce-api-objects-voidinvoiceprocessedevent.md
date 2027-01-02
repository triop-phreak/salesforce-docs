---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf94d74d1325326c752b2455122d6de15504ef515d48397ea91d2db026f151cd
title: VoidInvoiceProcessedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-voidinvoiceprocessedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-voidinvoiceprocessedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc2d6ae056fdef69c014d867ee36a9a157556cda20abe2ec76d68670b90d2888
products:
  - Salesforce Platform
---

# VoidInvoiceProcessedEvent

Notifies subscribers when the process started by the `/commerce/invoicing/invoices/{invoiceId}/actions/void` request is complete. The request attempts to void an invoice by crediting an invoice and changing its status to Voided, which prevents further changes. This object is available in API version 55.0 and later. This object is available in API version 55.0 and later.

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

`/event/VoidInvoiceProcessedEvent`

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available when Subscription Management is enabled.

## Fields

### `CorrelationIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** Reserved for future use.

### `CrMemoProcessErrDtlEvents`

**Type:** CrMemoProcessErrDtlEvent[]

**Properties:** Nillable

**Description:** Contains a list of error messages and error codes if the request failed. This field is available only in API versions 55.0–58.0. See the `ErrorDetails` field for error messages and error codes.

### `CreditMemoId`

**Type:** reference

**Properties:** Nillable

**Description:** The credit memo created to void the invoice as the result of a successful request. This field is a relationship field.

**Relationship Name:** CreditMemo

**Relationship Type:** Lookup

**Refers To:** CreditMemo

### `ErrorDetails`

**Type:** string

**Properties:** Nillable

**Description:** If the request fails, this field shows error messages, error codes, and the ID of the record on which the errors occurred. This field is available in API 58.0 and later.

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

### `InvoiceId`

**Type:** reference

**Properties:** Nillable

**Description:** The invoice that was voided as the result of a successful request. This field is a relationship field.

**Relationship Name:** Invoice

**Relationship Type:** Lookup

**Refers To:** Invoice

### `IsSuccess`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** Indicates whether the request was successful. The default value is 'false'.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RequestIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID returned in the `/commerce/billing/invoices/{invoiceId}/actions/void` response. Use this ID to identify the event for a specific request.

