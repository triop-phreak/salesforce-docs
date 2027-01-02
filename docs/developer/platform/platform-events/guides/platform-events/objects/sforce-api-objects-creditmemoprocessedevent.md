---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d2e85e427ca26fc611a225f9d5ae4f919b153943363c5cb2e520b8c869b9fe3
title: CreditMemoProcessedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-creditmemoprocessedevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-creditmemoprocessedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d98f6b6118f47b0deadd6a09930149d21134f201d42b87ae007b512c8d549deb
products:
  - Salesforce Platform
---

# CreditMemoProcessedEvent

Notifies subscribers when the process started by the `/commerce/invoicing/credit-memos` request is complete. This object is available in API version 55.0 and later.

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

`/event/CreditMemoProcessedEvent`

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

**Type:** [CreditMemoProcessedErrDtlEvent[]](sforce-api-objects-crmemoprocesserrdtlevent.md)

**Properties:** Nillable

**Description:** Contains a list of error messages and error codes if the request failed. This field is available only in API versions 55.0–58.0. See the `ErrorDetails` field for error messages and error codes.

### `CreditMemoId`

**Type:** reference

**Properties:** Nillable

**Description:** The credit memo created as the result of a successful request. This field is a relationship field.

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

### `IsSuccess`

**Type:** boolean

**Properties:** Defaulted on create

**Description:** Indicates whether the Create Standalone Credit Memo action was successful. The default value is 'false'.

### `ReplayId`

**Type:** string

**Properties:** Nillable

**Description:** Represents an ID value that is populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### `RequestIdentifier`

**Type:** string

**Properties:** Nillable

**Description:** The unique ID returned in the `/commerce/invoicing/credit-memos` response. Use this ID to identify the event for a specific request.

## Example

A user successfully runs a `/commerce/invoicing/credit-memos`, creates one credit memo, and receives this platform event when the request completes.

```nolang
{
		"IsSuccess": true,
		"CrMemoProcessErrDtlEvents": null,
		"CreatedById": "005RO000000g4LYYAY",
		"CorrelationIdentifier": "50gRO0000000jxc",
		"CreatedDate": "2023-03-17T15:09:18Z",
		"ErrorDetails": "[]",
		"InvoiceId": "3ttRO0000006839YAA",
		"CreditMemoId": "50gRO0000000jxcYAA",
		"RequestIdentifier": "d488e070-0fd8-4cde-a9fd-d7ca38d040f5"
}
```

## Example

A user runs a `/commerce/invoicing/invoices/{invoiceId}/actions/credit` request, which fails because the credit memo’s amount is greater than the invoice’s balance.

```nolang
{
		"IsSuccess": false,
		"CrMemoProcessErrDtlEvents": null,
		"CreatedById": "005RO000000g4LYYAY",
		"CorrelationIdentifier": "50gRO0000000jzi",
		"CreatedDate": "2023-03-17T22:55:11Z",
		  "ErrorDetails": "[{
	"ErrorSourceId": "50gRO0000000jzi",
	"ErrorCode": "RECORD_UPDATE_FAILED",
	"ErrorMessage": "An error occurred while updating the credit memo status to POSTED: Child events testing - fail updating credit memo status to posted Failed object Ids : 50gRO0000000jzi"
}]",
		"CreditMemoId": "50gRO0000000jziYAA",
		"RequestIdentifier": "9123a706-4a64-4beb-8942-4eb5abd1e59f"
	},
```

