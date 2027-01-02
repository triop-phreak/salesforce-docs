---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f0c8abbce03fb27d7c7ecc1b8469840d1e8c22cd8894ad21a7c34cc6097789d
title: RetrievalSummaryDefObject
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-retrievalsummarydefobject.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-retrievalsummarydefobject.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a29bb33e6c130c904e961999f9b83c5df04cb846f1ae855e022ab4d62ca067d
products:
  - Financial Services
---

# RetrievalSummaryDefObject

Represents a table that stores the rollup definitions of a retrieval definition. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### RecordAggregationDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The rollup definition that determines the records to retrieve.

    This field is a relationship field.

-   **Relationship Name**: RecordAggregationDefinition
-   **Refers To**: RecordAggregationDefinition

### RetrievalSummaryDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the related Retrieval Summary Definition.

    This field is a relationship field.

-   **Relationship Name**: RetrievalSummaryDefinition
-   **Relationship Type**: Master-detail
-   **Refers To**: RetrievalSummaryDefinition (the master object)

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The order that the rollup definition shows in the setup UI and API result.

