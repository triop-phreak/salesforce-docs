---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12c4d2173ee2178e1e6b200b699152cd51fb51095a0254ae15b6e68f3e53a46f
title: OcrTargetObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/tooling-api/intelligent-document-reader-tooling-api-objects-ocr-target-object.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocr-target-object.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2a1e5c01cb216c38bc4a8dc0eb2a210509b17b1154541b7f16c3128409b6eb26
products:
  - Industry Solutions
---

# OcrTargetObject

Represents the details of the object to which information from a document is extracted and mapped. This object is available in API version 55.0 and later.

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
- **Description**: The object to which information from a document is mapped. The possible values have only a representative list of objects. The exact list of supported objects depends on the license configuration in the org.

### TargetObjectRecordType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The record type of the target object to which information from a document is mapped. This field is available in API version 56.0 and later.

