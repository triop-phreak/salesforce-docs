---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6360fa7acedcbba09b7685f9798756f30a20fc3594f00e8041e2544baa9535c
title: OcrSampleDocumentPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/industries-einstein-api/tooling-api-objects-ocrsampledocumentpage.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-ocrsampledocumentpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4ff7953f1eb1e557c804cd5289429b1bf613cbbd1359cb4f27261c42df719f5
products:
  - Industry Solutions
---

# OcrSampleDocumentPage

Represents a collection of fields that define a page in the OCR sample document. This object is available in API version 52.0 and later.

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

### OcrSampleDocumentId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the OCR sample document.

  This is a relationship field.

- **Relationship Name**: OcrSampleDocument
- **Relationship Type**: Lookup
- **Refers To**: OcrSampleDocument

### PageHeight

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: Normalized height of the OCR sample document page.

### PageNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Page number of the page in the associated OCR sample document.

