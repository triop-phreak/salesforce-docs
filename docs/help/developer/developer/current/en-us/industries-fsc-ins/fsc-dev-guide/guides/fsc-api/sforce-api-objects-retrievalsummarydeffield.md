---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 34f1f656847954adfdf846ffc0582ce0878929ff4b1406dead43a81eb5ab85cb
title: RetrievalSummaryDefField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-retrievalsummarydeffield.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-retrievalsummarydeffield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64051e196effa80910371d3dd72a9f2d46180ef4546900f84251307c664942d3
products:
  - Financial Services
---

# RetrievalSummaryDefField

Represents a table that stores the fields to retrieve from the target object of a rollup definition. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Field

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The field to retrieve.

### RetrievalSummaryDefOrObjectId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The related retrieval summary definition or node.

    This field is a polymorphic relationship field.

-   **Relationship Name**: RetrievalSummaryDefOrObject
-   **Relationship Type**: Master-detail
-   **Refers To**: RetrievalSummaryDefObject, RetrievalSummaryDefinition (the master object)

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The order that the rollup definition shows in the setup UI and API result.

