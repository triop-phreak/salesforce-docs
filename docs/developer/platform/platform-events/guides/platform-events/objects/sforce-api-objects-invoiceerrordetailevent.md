---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b14249c58939a367c81ee1650535fe284a74c5900a0d14e2792333546533baff
title: InvoiceErrorDetailEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/platform-events/guides/platform-events/objects/sforce-api-objects-invoiceerrordetailevent.md
canonical_url: https://developer.salesforce.com/docs/platform/platform-events/guide/sforce-api-objects-invoiceerrordetailevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b86043b7cfc570e17fe380925a212eacc6a7d1a514d4eb8f4bb2bbb892c01ee3
products:
  - Salesforce Platform
---

# InvoiceErrorDetailEvent

Contains information about errors that occurred during the processing of a `/commerce/billing/invoices` request. This object is included in an `InvoiceProcessedEvent` message. You can't subscribe to `InvoiceErrorDetailEvent` directly. This object is available in API version 55.0 and later.

## Supported Calls

`describeSObjects()`

## Special Access Rules

This object is available when Subscription Management is enabled.

## Fields

### `ErrorCode`

**Type:** string

**Properties:** None

**Description:** Reference code for the type of error that occurred.

### `ErrorMessage`

**Type:** string

**Properties:** None

**Description:** Information about the error that occurred during processing.

### `ErrorSourceId`

**Type:** reference

**Properties:** Nillable

**Description:** The ID of the record where the error occurred. Can be an invoice or a billing schedule. This field is a polymorphic relationship field.

**Relationship Name:** ErrorSource

**Relationship Type:** Lookup

**Refers To:** Invoice

### `EventUuid`

**Type:** string

**Properties:** Nillable

**Description:** A universally unique identifier (UUID) that identifies a platform event message.

