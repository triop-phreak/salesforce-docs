---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3ae87d118a1aff013f4c07c23aa5fb2ca46c40be272460a4f99812919c98e579
title: OcrSampleDocumentPageItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/standard-objects/intelligent-document-reader-ocrsampledocumentpageitem.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrsampledocumentpageitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aeeae0d34601056c744de21f566de997a4117f51e54f3ef174c77472fa5e0686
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
- **Description**: Indicates whether the OCR sample document page item has a header.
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
- **Description**: The sequence number of the item on an OCR sample document page with multiple items.

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Title of the OCR sample document page item.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of OCR sample document page item.

  Possible value is TABLE.

