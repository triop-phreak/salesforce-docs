---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30fa69801f8f7e5276b4517bae7544a50b355038f9446556ea57a01d00a6a59a
title: OcrTemplateSampleDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/industries-einstein-api/industries-einstein-objects-ocrtemplatesampledocument.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/industries-einstein-objects-ocrtemplatesampledocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef0b182bddec88e46e2bc3e8efc1f13398721f7b8fa19eebeae5ca31e8dd4f06
products:
  - Health
---

# OcrTemplateSampleDocument

Represents a relationship between an OCR template and an OCR sample document. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### OcrSampleDocumentId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: ID of the OCR sample document associated with the OCR template sample document.

    This field is a relationship field.

-   **Relationship Name**: OcrSampleDocument
-   **Relationship Type**: Lookup
-   **Refers To**: OcrSampleDocument

### OcrTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the OCR template associated with the OCR template sample document.

    This field is a relationship field.

-   **Relationship Name**: OcrTemplate
-   **Relationship Type**: Lookup
-   **Refers To**: OcrTemplate

