---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7bb3089937a0a5f82a6f7ba1a59f7032b2ab584569931a0fab73a0931936b75
title: OcrTemplateSampleDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/standard-objects/intelligent-document-reader-ocrtemplatesampledocument.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrtemplatesampledocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fda067beef9966cae0466d80d0bb0a5a7e480084c01b1e84604122fabe2c85e1
products:
  - Industry Solutions
---

# OcrTemplateSampleDocument

Represents a relationship between an OCR template and an OCR sample document. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### OcrSampleDocumentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: ID of the OCR sample document associated with the OCR template sample document.

  This field is a relationship field.

- **Relationship Name**: OcrSampleDocument
- **Relationship Type**: Lookup
- **Refers To**: OcrSampleDocument

### OcrTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the OCR template associated with the OCR template sample document.

  This field is a relationship field.

- **Relationship Name**: OcrTemplate
- **Relationship Type**: Lookup
- **Refers To**: OcrTemplate
