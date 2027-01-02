---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 099a9e3b727d158b329dde3459b155a112a6de7771867a998f49c6b859fa4bf2
title: OcrTargetObjFieldMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/standard-objects/intelligent-document-reader-ocrtargetobjectfieldmapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrtargetobjectfieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2394f093c134cc6b50959fd9f2a1bd6aa0ec1be65b02212ea4fe33b4ed5b2ab4
products:
  - Industry Solutions
---

# OcrTargetObjFieldMapping

Represents the details of how information from a documentdocument field is mapped to fields in an object. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates if the OCR target object field mapping is available for use.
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
