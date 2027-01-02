---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08b67ac5444a977bc27be29c6af35c5a86f9e69f3c961aa99c0154355ca5cd4a
title: DecisionTableSourceCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/lookup-tables/tooling-api-objects-decisiontablesourcecriteria.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-decisiontablesourcecriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe23cf3602ae7f6741343f86b0e70bfbaed0287695c81b66d4023e8ac229a04e
products:
  - Industry Solutions
---

# DecisionTableSourceCriteria

Represents the fields and values from a data source that are used to define the condition logic of the data that's used in a decision table. This object is available in API version 59.0 and later.


## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE, GET, HEAD, PATCH, POST, Query`

## Fields

### DecisionTableId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the decision table that’s associated with the source criteria.

  This field is a relationship field.

- **Relationship Name**: DecisionTable
- **Relationship Type**: Lookup
- **Refers To**: DecisionTable

### ManageableState

### Operator

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The operator that’s applied to an associated decision table’s field to filter the data.
- **Default value**: `Equals`
- **Possible values**:

  - `Contains`—Available in API version 64.0 and later.
  - `DoesNotExistIn`
  - `DoesNotMatch`—Available in API version 64.0 and later.
  - `Equals`
  - `ExistsIn`
  - `GreaterOrEqual`
  - `GreaterThan`
  - `IsNotNull`
  - `IsNull`
  - `LessOrEqual`
  - `LessThan`
  - `Matches`
  - `NotEquals`

### SequenceNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The sequence number used in the associated decision table's source condition logic.

### SourceFieldName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the field that's used in the decision table.

### Value

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The value that’s expected in the source field used in the decision table.

### ValueType

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The type of the value that’s used to filter the source data.
- **Default value**: `Literal`
- **Possible values**:

  - `Formula`
  - `Literal`
  - `Lookup`
  - `Parameter`
  - `Picklist`
