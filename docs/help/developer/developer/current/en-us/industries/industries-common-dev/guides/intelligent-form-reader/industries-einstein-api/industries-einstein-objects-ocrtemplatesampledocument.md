---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d6f69916b2f6fd6e11880f8b47990d7062a2d0452aaaff3cc66d322d119c43ff
title: OcrTemplateSampleDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/industries-einstein-api/industries-einstein-objects-ocrtemplatesampledocument.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-objects-ocrtemplatesampledocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 402ff056a11dc4083cce240e1148dfc19251485a6b1c7b23cec63b0a56a597d0
products:
  - Industry Solutions
---

# OcrTemplateSampleDocument

Represents a relationship between an OCR template and an OCR sample document. This object is available in API version 50.0 and later.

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
