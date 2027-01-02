---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c5d693a0357c912ce5dab7b72f50a05e55a909c7c73823a8a8341de6e2c22d5
title: WorkOrderSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-workordersource.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-workordersource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 819569fa401106b93dfa37bb9dd5357b34d01eb3cfa4ea8a3f981b78ce161e1d
products:
  - Energy and Utilities
---

# WorkOrderSource

Represents the link between a work order and its originating trigger, such as an outage, incident, or problem. This junction object provides traceability between technical execution (work orders) and the events that prompt them, so you can report on effort spent on reactive maintenance versus proactive projects.  This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

-   **Type**: string
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the work order source.

### SourceId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the source for which the work order is created to mitigate the issue. This field is a polymorphic relationship field.
-   **Relationship Name**: Source
-   **Refers To**: Incident, Problem, ServiceOutage

### WorkOrderId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the work order for which the related Items are created. This field is a relationship field.
-   **Relationship Name**: WorkOrder
-   **Relationship Type**: Master-detail
-   **Refers To**: WorkOrder (the master object)
