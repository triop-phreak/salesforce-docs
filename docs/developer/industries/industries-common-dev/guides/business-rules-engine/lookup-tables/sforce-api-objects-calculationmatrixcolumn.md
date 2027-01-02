---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09d29a4db5f68af4d09b74da64f2fd48e1feb17eee4f408441c9fceb44b82e01
title: CalculationMatrixColumn
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/lookup-tables/sforce-api-objects-calculationmatrixcolumn.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-calculationmatrixcolumn.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4fec4f6b59a0ec6e8cac516805b1cb8c183512389729e45721c58877454bd213
products:
  - Industry Solutions
---

# CalculationMatrixColumn

Defines a column in a Decision Matrix. The label for this object is Decision Matrix Column. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Access to Decision Matrices requires Omnistudio licenses.

## Fields

### ApiName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The API name of the column.

### CalculationMatrixId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the Decision Matrix to which this column belongs.

  This is a relationship field.

- **Relationship Name**: CalculationMatrix
- **Relationship Type**: Lookup
- **Refers To**: CalculationMatrix

### ColumnType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies whether the column matches matrix input or is returned as output.
- **Possible values**:

  - `Input`
  - `Output`

### DataType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The type of data in the column.
- **Possible values**:

  - `Boolean`
  - `Currency`
  - `Number`
  - `NumberRange`
  - `Percent`
  - `Text`
  - `TextRange`

### DisplaySequence

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The position of this column in the column order.

### IsWildcardColumn

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Specifies that this column can contain a wildcard value such as `ALL`.
- **Default value**: `false`

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The column name.

### RangeValues

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: A list of values that define range boundaries.

### WildcardColumnValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value that indicates a wildcard, for example `ALL`. Applicable if `IsWildcardColumn` is `true`.
