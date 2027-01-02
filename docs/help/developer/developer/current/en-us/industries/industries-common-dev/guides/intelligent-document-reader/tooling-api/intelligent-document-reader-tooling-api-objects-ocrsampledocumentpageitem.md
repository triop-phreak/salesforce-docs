---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd74bc20d2fabdd086fcab029fd5c55d40f01685912fcd4d2ff8b5dbef9c9ee2
title: OcrSampleDocumentPageItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/tooling-api/intelligent-document-reader-tooling-api-objects-ocrsampledocumentpageitem.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocrsampledocumentpageitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee3b62af25aad783395244926f093cf958839f0e87f2d913ebee1a2a1bc68e7e
products:
  - Industry Solutions
---

# OcrSampleDocumentPageItem

Represents details of items present on an OCR sample document page. This object is available in API version 56.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

To use this tooling API object, your Salesforce org must have the AWSTextract1000LimitAddOn license.

## Fields

### HasHeader

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the OCR sample document page item has a header.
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

### OcrSampleDocumentPageId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the OCR sample document page associated with the page item.

  This field is a relationship field.

- **Relationship Name**: OcrSampleDocumentPage
- **Relationship Type**: Lookup
- **Refers To**: OcrSampleDocumentPage

### SequenceNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The sequence number of the item on an OCR sample document page with multiple items.

### Title

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Title of the OCR sample document page item.

### Type

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the type of OCR sample document page item.

  Possible values is `TABLE`.

