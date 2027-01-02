---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cee909a398f46705995db298bf339787d90131f76a1b26126809732cd637cb5
title: OcrTargetObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/standard-objects/intelligent-document-reader-ocrtargetobject.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrtargetobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c174f392f9139c4427caf03ff1c6c0ad8850273edc2213e5199f23cac1f36c64
products:
  - Industry Solutions
---

# OcrTargetObject

Represents the details of the object to which information from a document is extracted and mapped. This object is available in API version 55.0 and later.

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
