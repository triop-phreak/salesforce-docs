---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97cf536eafc56e716502928623fd684c674ea1b44480a307784956634b9cf3ac
title: OcrSampleDocumentPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/standard-objects/intelligent-document-reader-ocrsampledocumentpage.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrsampledocumentpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62b7258a88021a847f025a8497ee1f1c9bd30a87c5c2d056d94456b039dc2e67
products:
  - Industry Solutions
---

# OcrSampleDocumentPage

Represents the details of the fields that define a page in the OCR sample document. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### OcrSampleDocumentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the OCR sample document associated with the page.

  This is a relationship field.

- **Relationship Name**: OcrSampleDocument
- **Relationship Type**: Lookup
- **Refers To**: OcrSampleDocument

### PageHeight

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The normalized height of the OCR sample document page.

### PageNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The page number of the page in the associated sample document.

### PageSignature

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The signature created from a collection of fields to identify the page in an OCR sample document.

