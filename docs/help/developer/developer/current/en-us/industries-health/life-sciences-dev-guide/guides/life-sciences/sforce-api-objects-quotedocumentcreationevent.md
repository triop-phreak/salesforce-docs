---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcb42dc887ef0c5368605dc128140d5308d676cd058f7da34868bb02f9b0e118
title: QuoteDocumentCreationEvent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-quotedocumentcreationevent.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-quotedocumentcreationevent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a1612b008880cbe19dbcbaa649a8f57593c511d029904fdc692b01da7f74e5d
products:
  - Life Sciences
---

# QuoteDocumentCreationEvent

Represents the event that's generated when a quote document is created. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Fields

### DocumentType

- **Type**: picklist
- **Properties**: Create, Nillable, Restricted picklist
- **Description**: The type of the quote document being generated.
- **Possible values**:

  - `QUOTE_DOCUMENT`
  - `SFS_QUOTE_DOCUMENT`

### QuoteDocument

- **Type**: reference
- **Properties**: Create, Nillable
- **Description**: Stores the data of the generated quote document in PDF format.

  This field is a relationship field.

- **Relationship Name**: QuoteDocument
- **Refers To**: QuoteDocument

### Title

- **Type**: string
- **Properties**: Create, Nillable
- **Description**: A readable name of the quote document.

