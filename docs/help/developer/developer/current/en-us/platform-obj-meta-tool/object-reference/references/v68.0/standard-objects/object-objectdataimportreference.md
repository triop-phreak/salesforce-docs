---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f009ff40593ab8b54f469bb26870f51e02bcd9d615ff2f736b31df187766528b
title: ObjectDataImportReference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-objectdataimportreference.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectdataimportreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 474bf63e05bfc9fa98243f424f23386c7b772f2d06c15b2781f66176fb4b924a
products:
  - Salesforce Platform
---
# ObjectDataImportReference

Represents the relationships to the associated reference objects showing the source from which the data is imported.

## Version

Introduced in API version 56.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- ObjectDataImportReference is read only and can only be queried.

## Fields

### ObjectDataImportId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Foreign key to the ObjectDataImport object.

This field is a relationship field.
- **Relationship name:** ObjectDataImport
- **Relationship type:** masterdetail
- **Refers to:** [ObjectDataImport](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-objectdataimport.html)

### ObjectDataImportReferenceNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Foreign key to the reference object. For example, AsyncApiJob or DatasetImportRequest.

### ReferenceImportId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Relationship name:** ReferenceImport
- **Relationship type:** polymorphic
- **Refers to:** AsyncApiJob, DatasetImportRequest

