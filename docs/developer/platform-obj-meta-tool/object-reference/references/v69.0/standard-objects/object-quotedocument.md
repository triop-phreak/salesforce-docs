---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85a24bd1389ce84e983551212ee36d2989d99300a0978c67beca39bf2ee88135
title: QuoteDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-quotedocument.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quotedocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4c632880ecf37d61e850fc71ddc0b115da1f1878f30f81f3366571d8ec941b4c
products:
  - Salesforce Platform
---
# QuoteDocument

Represents a quote in document format.

## Version

Introduced in API version 17.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ContentVersionDocumentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID for the document’s version.
- **Relationship name:** ContentVersionDocument
- **Relationship type:** relationship
- **Refers to:** [ContentVersion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contentversion.html)

### Discount

- **Type:** percent
- **Properties:** Filter, Nillable, Sort
- **Description:** The discount for the quote used in the document.

### Document

- **Type:** base64
- **Properties:** Create, Nillable
- **Description:** The binary data of the document stored in the QuoteDocument object.

### DocumentGenerationProcessId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** DocumentGenerationProcess
- **Relationship type:** relationship
- **Refers to:** DocumentGenerationProcess

### DocumentGenerationStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 68.0

### DocumentTemplate

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 61.0
- **Description:** The ID of the template used to generate the document.

### ErrorMessage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0

### GrandTotal

- **Type:** currency
- **Properties:** Filter, Nillable, Sort
- **Description:** Grand total for the quote used in the document.

### Name

- **Type:** string
- **Properties:** Filter, idLookup, Sort
- **Description:** Name of the quote document.

### QuoteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID for the quote used for the document.
- **Relationship name:** Quote
- **Relationship type:** relationship
- **Refers to:** [Quote](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-quote.html)

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The status of the document.

The default value is `None`.
- **Possible values:**
  - **Completed** — Completed
  - **Failed** — Failed
  - **Generating** — Generating
  - **In Progress** — In Progress
  - **None** — None (default)
  - **Queued** — Queued
- **Default value:** None

## Usage

Use the QuoteDocument object to store a document that can be used to present the quote information to the customer.

