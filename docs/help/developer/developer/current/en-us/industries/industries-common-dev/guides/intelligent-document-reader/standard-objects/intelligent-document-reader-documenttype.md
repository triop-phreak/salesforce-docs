---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56b16f426ddaaa7a5b6703756d6490e5ec69a051dc469b5bcd8794f76f437aaa
title: Intelligent Document Reader Field on DocumentType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-document-reader/standard-objects/intelligent-document-reader-documenttype.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/intelligent-document-reader-documenttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c72744a56b141b493b3f03594bc298b5e46f581b396297b06ff54e3ad7196c8f
products:
  - Industry Solutions
---

# Intelligent Document Reader Field on DocumentType

Standard and custom fields extend the standard DocumentType object for use in Intelligent Document Reader to represent information about document types for identity documents or other documents containing information that you want to extract.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### FormType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The category of document that’s extracted. The OCR service considers this type while extracting text from the document. Available in API version 57.0 and later.
- **Possible values**:

  - `IDENTITY_DOCUMENT`—Identity Document
  - `USER_DEFINED_TYPE`—Other Forms


**See Also**

- [_Financial Services Cloud Developer Guide_: DocumentType](https://developer.salesforce.com/docs/atlas.en-us.financial_services_cloud_object_reference.meta/financial_services_cloud_object_reference/sforce_api_objects_documenttype.htm)
