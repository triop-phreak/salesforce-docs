---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 475cbe08989c492e82afcd49e3f36dc0f0ba241c50da6d7e51304e3aadb6f230
title: RetrievalSummaryDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-retrievalsummarydefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-retrievalsummarydefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c31cfb75fe3f0e31d3936799ff3a6b21118cc21c72c427a2741c89db2620d07c
products:
  - Financial Services
---

# RetrievalSummaryDefinition

Represents a table that stores the header information of a retrieval definition. This object is available in API version 61.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### DeveloperName

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique name of the object in the API.

### Language

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

### MasterLabel

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The master label of the retrieval summary definition.

### NamespacePrefix

-   **Type**: string
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: Namespace prefix associated with the retrieval summary definition.

### RootObject

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The root node object.

