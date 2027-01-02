---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b86c27b6e5f6f26de8386c8c5865b5077e16aeeb08dfaec1fcd0e465f77a319
title: AINaturalLangProcessRslt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/ai-accelerator-scoring-framework/scoring-framework/setup-objects/tooling-api-objects-ainaturallangprocessrslt.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-ainaturallangprocessrslt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e452c0e20f16a6b5b9d8d7477565da9f280d72c5c0b02a023c142512a6b6a5a5
products:
  - Industry Solutions
---

# AINaturalLangProcessRslt

Represents information about the object that stores the result of a natural language processing (NLP) operation. This object is available in API version 57.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### Reference Record

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the record with the text field that's processed by an AI natural language process request.
- **Relationship Type**: Lookup

### Text Field

- **Type**: string
- **Description**: The field storing the text that's processed by an natural language process request.

### Service Name

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Specifies the name of the service that's used to process an AI natural language process request.

### Response

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The response received after an AI natural language process request is processed.

### Status

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: Specifies the status of an AI natural language process request.

### Additional Information

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: Additional information about the request and result of the natural language processing. For example, this field can store the input prompt that's part of the request and the length of the response.

### Source Record

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The ID of the source record for which an AI natural language process request is processed.
- **Relationship Type**: Lookup

### AI Scoring Model Definition Version

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The AI Scoring Model Definition Version record that's used to process an AI natural language process request.
- **Relationship Type**: Lookup

### Request Text

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The text that's processed by an AI natural language process request in the absence of any reference or source record.

### Language

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The language of the text that's processed.

### Processed Chunk Count

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The number of chunks that have been processed.

### Custom Object List

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The list of custom objects used for processing an AI natural language processing request.
