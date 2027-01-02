---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a46f0479f41142ba8b84195aedddb08ab0ea284595da7f6c85174bd7014b0515
title: InvoiceProcessedDetailEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/platform-events/sforce-api-objects-invoiceprocesseddetailevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-invoiceprocesseddetailevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b412acfb6cfb5e2afcbc9c28af064a8201d64fa8d7390cb303bdf265862c24f1
products:
  - Revenue Cloud
---

# InvoiceProcessedDetailEvent

Represents the notification to customers regarding the results of an attempt to create an invoice from billing schedules as part of `/commerce/billing/invoices` request. The `InvoiceProcessedDetailEvent` platform event contains the results of an attempt to create an invoice from one or more billing schedules that share a grouping key. Each `InvoiceProcessedDetailEvent` platform event for an action is grouped within the parent `InvoiceProcessedDetailEvent` platform event. This object is available in API version 62.0 and later.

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

`/event/InvoiceProcessedEvent`.

## Event Delivery Allocation Enforced

No

## Special Access Rules

This object is available when Billing is enabled.

## Fields

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

### InvoiceErrorDetailEvents

-   **Type**: [InvoiceErrorDetailEvent](https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-invoiceerrordetailevent.md)[]
-   **Properties**: Nillable
-   **Description**: A list of errors that occurred while attempting to create the invoice.

### InvoiceId

-   **Type**: reference
-   **Properties**: Nillable
-   **Description**: The ID of the new invoice.

This field is a relationship field.

-   **Relationship Name**: Invoice
-   **Refers To**: Invoice

### InvoiceStatus

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: The value of the `Status` field on the invoice.

### IsSuccess

-   **Type**: boolean
-   **Properties**: Defaulted on create
-   **Description**: Required. Indicates whether the invoice creation attempt was successful (`true`) or not (`false`).

The default value is `false`.

