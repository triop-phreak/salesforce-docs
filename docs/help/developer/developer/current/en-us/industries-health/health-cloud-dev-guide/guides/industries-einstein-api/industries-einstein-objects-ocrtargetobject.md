---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72e42b315a25fb28a9359e91c4592256d95cb14a75bd6430f2e4849f4d4e25ee
title: OcrTargetObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/industries-einstein-api/industries-einstein-objects-ocrtargetobject.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/industries-einstein-objects-ocrtargetobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bca89608d20be8c31c6d0ba851cfbf3c8a67f3033aedb2de507483b88b682ef4
products:
  - Health
---

# OcrTargetObject

Represents the details of the object to which information from a document is extracted and mapped. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### OcrTemplateId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the OCR template with the target object’s fields mapped.

    This field is a relationship field.

-   **Relationship Name**: OcrTemplate
-   **Relationship Type**: Lookup
-   **Refers To**: OcrTemplate

### TargetObject

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The object to which information from a document is mapped.

### TargetObjectRecordType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The record type ID of the OCR target object. Available in API version 56.0 and later.

