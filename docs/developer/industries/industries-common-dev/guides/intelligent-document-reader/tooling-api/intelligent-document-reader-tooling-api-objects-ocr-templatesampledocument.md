---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e788c6449f38328a6bc75fbd083d94e541df547dcd9dafc2eb319e17ed1bab8
title: OcrTemplateSampleDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/tooling-api/intelligent-document-reader-tooling-api-objects-ocr-templatesampledocument.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-tooling-api-objects-ocr-templatesampledocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a7f13d72b383b58641a4dacadadf5c1479c933c14aa64c89001e5a6423bd0ce4
products:
  - Industry Solutions
---

# OcrTemplateSampleDocument

Represents a relationship between an OCR template and an OCR sample document. This object is available in API version 55.0 and later.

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
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: ID of the associated OCR sample document.

  This is a relationship field.

- **Relationship Name**: OcrSampleDocument
- **Relationship Type**: Lookup
- **Refers To**: OcrSampleDocument

### OcrTemplateId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the associated OCR template.

  This is a relationship field.

- **Relationship Name**: OcrTemplate
- **Relationship Type**: Lookup
- **Refers To**: OcrTemplate

