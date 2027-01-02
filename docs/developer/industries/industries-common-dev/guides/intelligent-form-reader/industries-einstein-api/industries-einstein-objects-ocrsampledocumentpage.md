---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60761899033ffa6548721fbc0bb1108efd7439fee5a67d07f74a9760cdd74c6f
title: OcrSampleDocumentPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/industries-einstein-api/industries-einstein-objects-ocrsampledocumentpage.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-objects-ocrsampledocumentpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f85196cfab42151eaccbff86449f39cf4eecaa0f5b4b609a28ca4d0047f3680
products:
  - Industry Solutions
---

# OcrSampleDocumentPage

Represents the details of the fields that define a page in the OCR sample document. This object is available in API version 52.0 and later.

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
- **Description**: The normalized height of the sample document page.

### PageNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The page number of the page in the associated sample document.

