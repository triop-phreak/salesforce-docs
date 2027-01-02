---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c6c3b1b95043b996e2e05a2ed3aea3e131f11a3bf6e01efe157efbcdc7caf2b
title: CrMemoProcessErrDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/platform-events/sforce-api-objects-crmemoprocesserrdtlevent.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-crmemoprocesserrdtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f6f83b4e9c1d851d1f5640d17c31b2d80964c390fb087b5f72a2489db1aa8e9
products:
  - Revenue Cloud
---

# CrMemoProcessErrDtlEvent

Represents the information about errors that occurred while creating or applying a credit memo as part of a request. This object is included in a `CreditInvoiceProcessedEvent`, `CreditMemoProcessedEvent,` `NegInvcLineProcessedEvent`, or `VoidInvoiceProcessedEvent` platform event message. You can't subscribe to `CrMemoProcessErrDtlEvent` platform event directly. This object is available in API version 62.0 and later.

## Supported Calls

`describeSObjects()`

## Special Access Rules

This object is available when Billing is enabled.

## Fields

### ErrorCode

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Reference code for the type of error that occurred.

### ErrorMessage

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: Information about the error that occurred during processing.

### ErrorSourceId

-   **Type**: reference
-   **Properties**: Nillable
-   **Description**: The ID of the record on which the error occurred during the credit memo creation process and the application process.

This field is a polymorphic relationship field.

-   **Relationship Name**: ErrorSource
-   **Refers To**: CreditMemo, CreditMemoLine, Invoice, InvoiceLine

### EventUuid

-   **Type**: string
-   **Properties**: Nillable
-   **Description**: A universally unique identifier (UUID) that identifies a platform event message.

