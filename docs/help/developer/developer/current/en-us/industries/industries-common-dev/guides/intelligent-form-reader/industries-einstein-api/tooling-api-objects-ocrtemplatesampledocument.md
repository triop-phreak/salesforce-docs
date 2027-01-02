---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d175046cb63084d9ae59f418f9f36c8fd8591e316606d4f27bc8d61f50f64291
title: OcrTemplateSampleDocument
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/industries-einstein-api/tooling-api-objects-ocrtemplatesampledocument.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-ocrtemplatesampledocument.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df97b0ef5486f145d8526e62b26008e0bf22730bf68d5ac3c5cbe68903ca1b97
products:
  - Industry Solutions
---

# OcrTemplateSampleDocument

Represents a relationship between an OCR template and an OCR sample document. This object is available in API version 52.0 and later.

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

