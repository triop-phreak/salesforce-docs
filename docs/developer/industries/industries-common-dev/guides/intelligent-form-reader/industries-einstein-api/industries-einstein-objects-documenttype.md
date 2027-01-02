---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5847ec711d201225e6b1697ac0671578cdc658e2e1807dded778f6f76572bac7
title: Intelligent Form Reader Field on DocumentType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/intelligent-form-reader/industries-einstein-api/industries-einstein-objects-documenttype.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/industries-einstein-objects-documenttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9d8b22e6fb50dabd47e272a94e25975b99439339eb74ba01bc55a953f090b3d
products:
  - Industry Solutions
---

# Intelligent Form Reader Field on DocumentType

Standard and custom fields extend the standard DocumentType object for use in Intelligent Form Reader to represent information about document types for identity documents or other documents with information that you want to extract. This field is available in API version 57.0 and later.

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
