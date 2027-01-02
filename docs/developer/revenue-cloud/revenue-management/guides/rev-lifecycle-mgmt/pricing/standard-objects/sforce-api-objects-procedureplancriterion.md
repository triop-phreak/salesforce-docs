---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fa3a764476d8233ec0ac3228e202f8c043c53fc6457a7910233ff88de8f5aef
title: ProcedurePlanCriterion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/standard-objects/sforce-api-objects-procedureplancriterion.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-procedureplancriterion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aebe97ce2e9516b72e7f7ff0f5abb63fcd7be7d8911b76be4971f3b3a2d0ce2f
products:
  - Revenue Cloud
---

# ProcedurePlanCriterion

The procedure plan option associated with the procedure plan criterion record. This object is available in API version 67.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### ActualValue

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The user-defined value that is compared to the value of the SObject field value.

### DataType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The data type of the field from the selected object.

### FieldPath

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The path of the field used in a procedure in relation to the object that the field belongs to.

### ObjectField

-   **Type**: string
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The object field value used to resolve the procedure plan option.

### Operator

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the operator used by the procedure plan criterion.

Possible values are:

-   Equals
-   GreaterThan
-   GreaterThanOrEquals
-   In
-   IsNotNull
-   IsNull
-   LessThan
-   LessThanOrEquals
-   NotEquals
-   NotIn

### ProcedurePlanOptionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: This field is a relationship field.
-   **Relationship Name**: ProcedurePlanOption
-   **Relationship Type**: Master-detail
-   **Refers To**: ProcedurePlanOption (the master object)

### Sequence

-   **Type**: int
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The sequence in which the conditions defined in the procedure plan criteria are processed.

