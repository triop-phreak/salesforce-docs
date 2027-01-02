---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e7441e1321187cdb4c210476563bee28c53c048bd8c5844f6f4a9be9c5ab20f
title: OcrTargetObjFieldMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/industries-einstein-api/industries-einstein-objects-ocrtargetobjfieldmapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-objects-ocrtargetobjfieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe037bbf458f0d30dde5466e9e4f402e55f49a0b7601271e45a56cdc757bd510
products:
  - Industry Solutions
---

# OcrTargetObjFieldMapping

Represents the details of how information from a document field is mapped to fields in an object. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the OCR target object field mapping is available for use (`true`) or not (`false`).
- **Default value**: `false`

### OcrSampleDocFieldId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the OCR sample document field associated with the field mapping.

  This field is a relationship field.

- **Relationship Name**: OcrSampleDocField
- **Relationship Type**: Lookup
- **Refers To**: OcrSampleDocumentField

### OcrTargetObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the OCR target object associated with the field mapping.

  This field is a relationship field.

- **Relationship Name**: OcrTargetObject
- **Relationship Type**: Lookup
- **Refers To**: OcrTargetObject

### TargetField

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The field of a target object’s record, which is mapped to a document field to store the information extracted from that document field.

### Type

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of field mapping. Available in API version 56.0 and later.
- **Default value**: `FormField`
- **Possible values**:

  - `FormField`
  - `TableColumn`
