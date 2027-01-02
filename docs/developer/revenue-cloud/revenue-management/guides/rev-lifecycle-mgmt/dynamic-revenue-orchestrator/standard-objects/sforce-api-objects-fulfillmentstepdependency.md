---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90e246e02a609e821362fde46569857854fb1a155acd1ea54e991a0ebf60a8b4
title: FulfillmentStepDependency
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/dynamic-revenue-orchestrator/standard-objects/sforce-api-objects-fulfillmentstepdependency.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-fulfillmentstepdependency.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c536789f744f3112148e6b1dee8b645dd082b000538f25aba7b7bb98b71e4b37
products:
  - Revenue Cloud
---

# FulfillmentStepDependency

Represents a dependency between tasks by defining the order between a task and one that depends on it. This object is available in API version 61.0 and later.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### DependencyDefinitionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the fulfillment step dependency definition.

This field is a relationship field.

-   **Relationship Name**: DependencyDefinition
-   **Refers To**: FulfillmentStepDependencyDef

### DependentStepId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The name of a fulfillment step that depends on this step.

This field is a relationship field.

-   **Relationship Name**: DependentStep
-   **Relationship Type**: Master-detail
-   **Refers To**: FulfillmentStep

### DependsOnStepId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the fulfillment step that this step depends on. That is, the name of the step that must be executed before this one can run.

This field is a relationship field.

-   **Relationship Name**: DependsOnStep
-   **Refers To**: FulfillmentStep

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: An automatically generated name for the fulfillment step dependency.

