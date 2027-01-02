---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 57f1c348cf7e3d7448d0dcdf194628cf02bf06077f56566b7d53f524bf66e3da
title: OcrSampleDocumentPage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/tooling-api/intelligent-document-reader-tooling-api-objects-ocr-sampledocumentpage.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocr-sampledocumentpage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8f7df4702272bd50e6e3301980c6998d42ea5c89bfc0888f7a662d390a691fe
products:
  - Industry Solutions
---

# OcrSampleDocumentPage

Represents a collection of fields that define a page in the OCR sample document. This object is available in API version 55.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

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

