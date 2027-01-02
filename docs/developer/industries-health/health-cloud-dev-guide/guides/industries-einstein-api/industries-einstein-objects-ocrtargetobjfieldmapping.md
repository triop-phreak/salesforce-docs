---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd5829a3529b20ccbeaba3f2de206e868efdba169691cc2ba67cad528c7ae538
title: OcrTargetObjFieldMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/industries-einstein-api/industries-einstein-objects-ocrtargetobjfieldmapping.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/industries-einstein-objects-ocrtargetobjfieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0c22f4fb1795be3ade57e89984d7e299ce8758e9b2ac5cfd2ba3cf7b2da1614c
products:
  - Health
---

# OcrTargetObjFieldMapping

Represents the details of how information from a document field is mapped to fields in an object. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the OCR target object field mapping is available for use (`true`) or not (`false`).
-   **Default value**: `false`

### OcrSampleDocFieldId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: ID of the OCR sample document field associated with the field mapping.

    This field is a relationship field.

-   **Relationship Name**: OcrSampleDocField
-   **Relationship Type**: Lookup
-   **Refers To**: OcrSampleDocumentField

### OcrTargetObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: ID of the OCR target object associated with the field mapping.

    This field is a relationship field.

-   **Relationship Name**: OcrTargetObject
-   **Relationship Type**: Lookup
-   **Refers To**: OcrTargetObject

### TargetField

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The field of a target object’s record, which is mapped to a document field to store the information extracted from that document field.

### Type

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of field mapping. Available in API version 56.0 and later.
-   **Default value**: `FormField`
-   **Possible values**:

    -   `FormField`
    -   `TableColumn`

