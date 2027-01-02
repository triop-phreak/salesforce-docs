---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e42ceca11177805e67f4141aee3818070792399b77635b3058702fc3cd61ee43
title: ProcedurePlanCriterion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/tooling-objects/tooling-api-objects-procedureplancriterion.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/tooling-api-objects-procedureplancriterion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abbd433f907e69c80dc96ba5d56aa83eece87670d9509940fbb45b6947240bca
products:
  - Revenue Cloud
---

# ProcedurePlanCriterion

Represents a criterion within a procedure plan option record. This object is available in API version 62.0 and later.



**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.



## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### ActualValue

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The user-defined value that’s compared to the value of the sObject field value.

### DataType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The data type of the field from the selected object.

### FieldPath

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The path of the field used in a procedure in relation to the object that the field belongs to.

### ObjectField

**Type:** string

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The Salesforce object field value used to resolve the procedure plan option.

### Operator

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The operator used by the procedure plan criterion.

Valid values are:

-   `Equals`
-   `GreaterThan`
-   `GreaterThanOrEquals`
-   `In`
-   `IsNotNull`
-   `IsNull`
-   `LessThan`
-   `LessThanOrEquals`
-   `NotEquals`
-   `NotIn`

### ProcedurePlanOptionId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The procedure plan option associated with the procedure plan criterion record.

This field is a relationship field.

**Relationship Name:** ProcedurePlanOption

**Relationship Type:** Master-detail

**Refers To:** ProcedurePlanOption (the master object)

### Sequence

**Type:** int

**Properties:** Create, Filter, Group, Sort

**Description:** The sequence in which the conditions defined in the procedure plan criteria are processed.

