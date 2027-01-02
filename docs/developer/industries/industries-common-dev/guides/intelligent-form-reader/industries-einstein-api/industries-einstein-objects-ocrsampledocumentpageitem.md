---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 579d219bc173209a53ca3c2331c944b830d968636b1b79c893f07054532622b6
title: OcrSampleDocumentPageItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/industries-einstein-api/industries-einstein-objects-ocrsampledocumentpageitem.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-objects-ocrsampledocumentpageitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d5f678c01a42bd4cc2cc60708f6a1b32e6e181a120e3489a4320175a06686f96
products:
  - Industry Solutions
---

# OcrSampleDocumentPageItem

Represents details of items present on an OCR sample document page. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### HasHeader

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the OCR sample document page item has a header (`true`) or not (`false`).
- **Default value**: `false`

### OcrSampleDocumentPageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the OCR sample document page associated with the page item.

  This field is a relationship field.

- **Relationship Name**: OcrSampleDocumentPage
- **Relationship Type**: Lookup
- **Refers To**: OcrSampleDocumentPage

### SequenceNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Sequence number of the item on an OCR sample document page with multiple items.

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Title of the OCR sample document page item.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of OCR sample document page item.

  Possible value is `TABLE`.

