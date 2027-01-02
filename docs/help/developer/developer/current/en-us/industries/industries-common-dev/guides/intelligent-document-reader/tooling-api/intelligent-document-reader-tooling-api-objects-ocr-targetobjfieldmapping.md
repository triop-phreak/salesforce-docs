---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e72e860cd304ea1910fbbfc3c6fb156aeec9aa59ffa3be4ec4abe879269712d
title: OcrTargetObjFieldMapping
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/tooling-api/intelligent-document-reader-tooling-api-objects-ocr-targetobjfieldmapping.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocr-targetobjfieldmapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 033fde4b3e0cc5de8f8a6150415425db8a7401a7cd92d3ea82f039c81bf1c13b
products:
  - Industry Solutions
---

# OcrTargetObjFieldMapping

Represents the details of how information from a document field is mapped to fields in an object. This object is available in API version 55.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

To use this tooling API object, your Salesforce org must have the AWSTextract1000LimitAddOn license.

## Fields

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates if the OCR target object field mapping is available for use.
- **Default value**: `false`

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

### OcrSampleDocFieldId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: ID of the associated OCR sample document field.

  This is a relationship field.

- **Relationship Name**: OcrSampleDocField
- **Relationship Type**: Lookup
- **Refers To**: OcrSampleDocumentField

### OcrTargetObjectId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the target object.

  This is a relationship field.

- **Relationship Name**: OcrTargetObject
- **Relationship Type**: Lookup
- **Refers To**: OcrTargetObject

### TargetField

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Field to which information is mapped.

  The possible values depend on the license configuration in the org. The supported fields are those belonging to the objects that are available in the `TargetObject` field of OcrTargetObject. Not all fields of these supported objects are available for mapping.

### Type

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of field mapping.. Available in API version 56.0 and later.
- **Default value**: `FormField`
- **Possible values**:

  - `FormField`
  - `TableColumn`

