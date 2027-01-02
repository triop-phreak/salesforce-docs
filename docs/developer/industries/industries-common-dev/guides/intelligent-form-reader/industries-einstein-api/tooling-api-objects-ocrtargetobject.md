---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a9c62b85e4db248b9743febf6557f55612ea59fddfe8d0ccbbeafc14ef978fd
title: OcrTargetObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/industries-einstein-api/tooling-api-objects-ocrtargetobject.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-ocrtargetobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 962959d2f0c8fb4296bb715fd7b1d4601662e67544f5cd16e12d69051b4a5abd
products:
  - Industry Solutions
---

# OcrTargetObject

Represents the details of the object to which information from a document is extracted and mapped. This object is available in API version 52.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

To use this tooling API object, your Salesforce org must have the AWSTextract1000LimitAddOn license.

## Fields

### ManageableState

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Indicates the manageable state of the specified component that is contained in a package.
- **Possible values**:

  - `beta`—Managed-Beta
  - `deleted`—Managed-Proposed-Deleted
  - `deprecated`—Managed-Proposed-Deprecated
  - `deprecatedEditable`—SecondGen-Installed-Deprecated
  - `installed`—Managed-Installed
  - `installedEditable`—SecondGen-Installed-Editable
  - `released`—Managed-Released
  - `unmanaged`—Unmanaged

### OcrTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the associated OCR template.

  This is a relationship field.

- **Relationship Name**: OcrTemplate
- **Relationship Type**: Lookup
- **Refers To**: OcrTemplate

### TargetObject

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The object to which information from a document is mapped. The list below is only a representative list of objects. The exact list of supported objects depends on the license configuration in the org.

### TargetObjectRecordType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The record type of the target object to which information from a document is mapped. This field is available in API version 56.0 and later.

