---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36b4cf4c010882a69c785f5fa181be5e4cbca8f94155af359f0b7af925f8a94d
title: InvoiceErrorDetailEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/platform-events/sforce-api-objects-invoiceerrordetailevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-invoiceerrordetailevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bf528d7b797d1c88a1f2559b2fb733958a0c8bafdc7ba1855288dffc4e94d90
products:
  - Revenue Cloud
---

# InvoiceErrorDetailEvent

Represents information about the errors that occurred during the processing of a `/commerce/billing/invoices` request. This object is included in an `InvoiceProcessedEvent` platform event message. You can't subscribe to `InvoiceProcessedEvent` platform event directly. This object is available in API version 62.0 and later.

## Supported Calls

`describeSObjects()`

## Special Access Rules

This object is available when Billing is enabled.

## Fields

### ErrorCode

-   **Type**: string
-   **Properties**: None
-   **Description**: Reference code for the type of error that occurred.

### ErrorMessage

-   **Type**: string
-   **Properties**: None
-   **Description**: Information about the error that occurred during processing.

### ErrorSourceId

-   **Type**: reference
-   **Properties**: Nillable
-   **Description**: The ID of the record where the error occurred. This record can be an invoice or a billing schedule.

This field is a polymorphic relationship field.

-   **Relationship Name**: ErrorSource
-   **Refers To**: BillingSchedule, Invoice

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

