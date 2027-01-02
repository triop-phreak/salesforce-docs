---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90382ade1d634ca84bb86c31abd7b53bd0438dc7c622dc6bd8513835db430de4
title: OcrTargetObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/industries-einstein-api/industries-einstein-objects-ocrtargetobject.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-objects-ocrtargetobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2ee637dd4aab5158b64e6a394d796d4ea7b6a26ba35fb2416b32bb68b5614ff
products:
  - Industry Solutions
---

# OcrTargetObject

Represents the details of the object to which information from a document is extracted and mapped. This object is available in API version 50.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### OcrTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the OCR template with the target object’s fields mapped.

  This field is a relationship field.

- **Relationship Name**: OcrTemplate
- **Relationship Type**: Lookup
- **Refers To**: OcrTemplate

### TargetObject

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The object to which information from a document is mapped.

### TargetObjectRecordType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The record type ID of the OCR target object. Available in API version 56.0 and later.
