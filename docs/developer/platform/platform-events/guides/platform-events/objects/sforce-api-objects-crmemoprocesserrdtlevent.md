---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bc2d3d362e9693b9f3e5a3658b12ddd6000cd48dd9b494e65467be961d5d221
title: CrMemoProcessErrDtlEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-crmemoprocesserrdtlevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-crmemoprocesserrdtlevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c9a555dc1aea8d1ad9e6a5a38fe967050e267df67e81770cffcf59266405dc2
products:
  - Salesforce Platform
---

# CrMemoProcessErrDtlEvent

Contains information about errors that occurred while creating or applying a credit memo as part of a request. This object is included in a `CreditInvoiceProcessedEvent`, `CreditMemoProcessedEvent`, `NegInvcLineProcessedEvent`, or `VoidInvoiceProcessedEvent` message. You can't subscribe to `CrMemoProcessErrDtlEvent` directly. This object is available in API versions 55.0–58.0. In API version 58.0, this field returns a null result. See the `ErrorDetails` field on the `CreditInvoiceProcessedEvent`, `CreditMemoProcessedEvent`, `NegInvcLineProcessedEvent`, or `VoidInvoiceProcessedEvent` object for error information.

## Supported Calls

`describeSObjects()`

## Special Access Rules

This object is available when Subscription Management is enabled.

## Fields

### `ErrorCode`

**Type:** string

**Properties:** Nillable

**Description:** Reference code for the type of error that occurred.

### `ErrorMessage`

**Type:** string

**Properties:** Nillable

**Description:** Information about the error that occurred during processing.

### `ErrorSourceId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the record on which the error occurred during the credit memo creation process and the application process. This field is a polymorphic relationship field.

**Relationship Name:** ErrorSource

**Relationship Type:** Lookup

**Refers To:** CreditMemo, CreditMemoLine, Invoice, InvoiceLine

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

