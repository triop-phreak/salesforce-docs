---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48ed42aa926736996cbfdee4729a21543b4bfea67d682ad10c59e2d0e9b53aeb
title: StageCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/tooling-api-objects-stagecondition.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/tooling-api-objects-stagecondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26efb8c6ff1f5e668fe2bd1ec9c5a0f66b48ce61122692595a4377bb95798745
products:
  - Financial Services
---

# StageCondition

Represents a collection of fields to set up the rules in transition criteria and stage change, including the object state, logic, and values. This object is available in API version 62.0 and later.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Special Access Rules

To access this object in your org, enable the Stage Management setting.

## Fields

### ManageableState

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**

### Operator

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Operator for stage condition filter (enumeration of type string).
-   **Possible values**:

    -   `Contains`
    -   `DoesNotContain`
    -   `Equals`
    -   `GreaterOrEqual`
    -   `GreaterThan`
    -   `LessOrEqual`
    -   `LessThan`
    -   `NotEqualTo`
    -   `StartsWith`

### SequenceNumber

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The order of the object state transition condition in a sequence.

### SourceField

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The object field to define filter conditions.

### StageCriteriaId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The stage criteria associated with the stage definition.

    This field is a relationship field.

-   **Relationship Name**: StageCriteria
-   **Relationship Type**: Master-detail
-   **Refers To**: StageCriteria (the master object)

### Value

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: Value for the field criteria.

