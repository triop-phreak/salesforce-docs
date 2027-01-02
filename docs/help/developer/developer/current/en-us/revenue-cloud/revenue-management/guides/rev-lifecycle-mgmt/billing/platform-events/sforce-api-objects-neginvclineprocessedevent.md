---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c185bf6926968c5e84863655f041e0e378b605e8b8db695f50c19ec8efcffeac
title: NegInvcLineProcessedEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/platform-events/sforce-api-objects-neginvclineprocessedevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-neginvclineprocessedevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 641d10a6b2f2695c0fd29b3f222dec5a13cc6f2d4d1d49940433e8ecdba32846
products:
  - Revenue Cloud
---

# NegInvcLineProcessedEvent

Represents the notification to the customers when a negative invoice line is converted to a credit memo This object is available in API version 62.0 and later.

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

`/event/NegInvcLineProcessedEvent`.

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available when Billing is enabled.

## Fields

### CorrelationIdentifier

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Reserved for future use.

### CrMemoProcessErrDtlEvents

-   **Type**: [CrMemoProcessErrDtlEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-crmemoprocesserrdtlevent.md)
-   **Properties**: Nillable
-   **Description**: A compilation of error messages and error codes for a failed request. See the `ErrorDetails` field for error messages and error codes.

### CreditMemoId

-   **Type**: reference
-   **Properties**: Nillable
-   **Description**: The ID of the credit memo created as a result of the successful conversion of a negative invoice line.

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
-   **Description**: The ID of the invoice that this event is in reference to.

This field is a relationship field.

-   **Relationship Name**: Invoice
-   **Refers To**: Invoice

### IsAutomatedNegativeInvoiceLineConversion

-   **Type**: boolean
-   **Properties**: Defaulted on create
-   **Description**: Indicates whether this event is generated either by an automated process to convert negative invoice lines to credit memos (`true`) or by a manual process (`false`).

The default value is `false`.

### IsSuccess

-   **Type**: boolean
-   **Properties**: Defaulted on create
-   **Description**: Required. Indicates whether the negative invoice lines were converted successfully to credit memos (`true`) or not (`false`).

The default value is `false`.

### ReplayId

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Represents an ID value that’s populated by the system and refers to the position of the event in the event stream. Replay ID values aren’t guaranteed to be contiguous for consecutive events. A subscriber can store a replay ID value and use it on resubscription to retrieve missed events that are within the retention window.

### RequestIdentifier

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: The unique identifier of the request. This field is always empty.

