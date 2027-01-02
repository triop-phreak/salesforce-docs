---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a607d5c94dbf279e63bef54e38bf8af758079c70b1469fcf65aa2c8b9b065999
title: InvoiceDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-invoicedocument.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicedocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a1158d39a02d55ec6982e496fb34435f5fece7942f24f0db842aa7b5fe3a780
products:
  - Salesforce Platform
---
# InvoiceDocument

Tracks and displays the status of documents generated for invoices. Invoice documents are available in the related lists of invoice entity records.

## Version

Introduced in API version 63.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`

## Special Access Rules
- This object is available with Billing (Revenue Cloud).
- For information about this object that's available with Billing (Revenue Cloud), including its special access rules, see the [Revenue Cloud Developer Guide](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoicedocument.md).

## Fields

### ContentDocumentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the generated PDF document.

This field is a relationship field.
- **Relationship name:** ContentDocument
- **Relationship type:** relationship
- **Refers to:** [ContentDocument](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentdocument.html)

### DateGenerated

- **Type:** date
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The date on which the PDF is generated.

### DocumentGenerationProcessId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the entity that contains the information used to create the PDF invoice.

This field is a relationship field.
- **Relationship name:** DocumentGenerationProcess
- **Relationship type:** relationship
- **Refers to:** DocumentGenerationProcess

### DocumentNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The ID of the generated document.

### ErrorMessage

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Errors that occur during PDF generation.

### InvoiceId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the invoice entity to which the invoice document is attached.

This field is a relationship field.
- **Relationship name:** Invoice
- **Relationship type:** masterdetail
- **Refers to:** [Invoice](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-invoice.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The status of the PDF generation process.
- **Possible values:**
  - **Blocked** — Blocked
  - **Cancelled** — Cancelled
  - **Failure** — Failure
  - **Pending** — Pending
  - **Success** — Success

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [InvoiceDocumentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

