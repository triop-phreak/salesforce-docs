---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43ba23df53fa40b6bd38fdc264918786a9a973c10fed1d785f4a669f0bd38734
title: OcrDocumentScanResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/standard-objects/intelligent-document-reader-ocrdocumentscanresult.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-ocrdocumentscanresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42930ddc70473f96d929d6c539aeb5fdca564d69b31ec52464d33f79169eb64c
products:
  - Industry Solutions
---

# OcrDocumentScanResult

Represents the details of the information extracted from the document. This object is available in API version 55.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Sharing Rule

The [ContentDocument](https://developer.salesforce.com/docs/atlas.en-us.api.meta/api/sforce_api_objects_contentdocument.htm) sharing rule is applicable to all the related OcrDocumentScanResult.

Users can access OcrDocumentScanResult only when you share the related ContentDocument.

## Fields

### ContentDocumentId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: ID of the content document associated with the OCR document scan result.

  This field is a relationship field.

- **Relationship Name**: ContentDocument
- **Relationship Type**: Lookup
- **Refers To**: ContentDocument

### ContentVersionId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: ID of the content document associated with the OCR document scan result.

  This field is a relationship field.

- **Relationship Name**: ContentDocument
- **Relationship Type**: Lookup
- **Refers To**: ContentDocument

### DocumentTypeId

- **Type**: string
- **Properties**: Create, Nillable, Update
- **Description**: The document type of the OCRed document. It can be null if the document type for the associated Content Document is managed externally, such as through a Document Checklist Item. The document type is required when the document is specified as a blob or a URL.

### ErrorMessage

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The message with information about the failure of OCR API calls during extraction.

### ExtractedItemData

- **Type**: textarea
- **Properties**: Nillable
- **Description**: A JSON string from the OCR service’s response containing data extracted from items in the document. Available in API version 56.0 and later.

### ExtractedValues

- **Type**: textarea
- **Properties**: Nillable
- **Description**: The information extracted from the document.

  This field is encryptable with Salesforce Platform Encryption.

### ExtractedRawData

- **Type**: textarea
- **Properties**: Nillable
- **Description**: A JSON string from the OCR service response containing data extracted from the document in a raw format.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view. If this value is null, the user might have only accessed this record or list view (`LastReferencedDate`) but not viewed it.

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Name of the OCR document scan result.

### OcrService

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The name of the OCR service that extracts information from the document and maps it to the Salesforce object.
- **Possible values**:

  - `AMAZON_TEXTRACT`
  - `AMAZON_TEXTRACT_ANALYZED_ID`—Available in API version 57.0 and later.
  - PDF_DOCX_EXTRACT_TEXT

### OcrStatus

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Status of the extraction and mapping of information from the document field.
- **Possible values**:

  - `ERROR`
  - `OCR_ENQUEUE`
  - `SUCCESS`

### PageNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The number of the page in the document in which the extracted value is available.

### Rotation

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: Angle of the document at which it’s scanned.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.


- [OcrDocumentScanResultFeed](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [OcrDocumentScanResultHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.


