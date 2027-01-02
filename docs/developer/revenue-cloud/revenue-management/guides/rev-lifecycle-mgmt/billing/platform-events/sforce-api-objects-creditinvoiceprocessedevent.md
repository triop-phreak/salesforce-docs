---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 008ffba24acb07890c411c6337555c2bb1fe7fc0680c04ce2960911bb0f7649a
title: CreditInvoiceProcessedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/platform-events/sforce-api-objects-creditinvoiceprocessedevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-creditinvoiceprocessedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01b55a2746e8b07006ab87c38e5740658837e1a0793ed05ca54f07687acaaea0
products:
  - Revenue Cloud
---

# CreditInvoiceProcessedEvent

Represents the notification to the customers after the process initiated by the `/commerce/invoicing/invoices/{invoiceId}/actions/credit` request is complete. This object is available in API version 62.0 and later.

## Supported Calls

`describeSObjects()`

## Supported Subscribers

|Subscriber|Supported?|
|----------|----------|
|Apex Triggers|Yes|
|Flows|Yes|
|Processes|Yes|
|Pub/Sub API|Yes|
|Streaming API (CometD)|Yes|

## Subscription Channel

`/event/CreditInvoiceProcessedEvent`.

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available when Billing is enabled.

-   **[CrMemoProcessErrDtlEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-crmemoprocesserrdtlevent.md)**  


    Represents the information about errors that occurred while creating or applying a credit memo as part of a request. This object is included in a `CreditInvoiceProcessedEvent`, `CreditMemoProcessedEvent,` `NegInvcLineProcessedEvent`, or `VoidInvoiceProcessedEvent` platform event message. You can't subscribe to `CrMemoProcessErrDtlEvent` platform event directly. This object is available in API version 62.0 and later.


## Fields

### CorrelationIdentifier

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Reserved for future use.

### CrMemoProcessErrDtlEvents

-   **Type**: [CrMemoProcessErrDtlEvent[]](sforce-api-objects-crmemoprocesserrdtlevent.md)
-   **Properties**: Nillable
-   **Description**: A compilation of error messages and error codes for a failed request. See the `ErrorDetails` field for error messages and error codes.

### CreditMemoId

-   **Type**: reference
-   **Properties**: Nillable
-   **Description**: The credit memo created as the result of a successful request.

This field is a relationship field.

-   **Relationship Name**: CreditMemo
-   **Refers To**: CreditMemo

### ErrorDetails

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: If the request fails, this field shows error messages, error codes, and the ID of the record on which the errors occurred.

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### InvoiceId

-   **Type**: reference
-   **Properties**: Nillable
-   **Description**: The invoice credited as the result of a successful request.

This field is a relationship field.

-   **Relationship Name**: Invoice
-   **Refers To**: Invoice

### IsSuccess

-   **Type**: boolean
-   **Properties**: Defaulted on create
-   **Description**: Required. Indicates whether the request was successful (`true`) or not (`false`).

The default value is `false`.

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: An ID value that’s populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### RequestIdentifier

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: The unique ID returned in the response. Use this ID to identify the event for a specific request.

