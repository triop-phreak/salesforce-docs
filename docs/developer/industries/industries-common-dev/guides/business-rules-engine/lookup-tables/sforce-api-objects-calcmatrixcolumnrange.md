---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58c8b9c057c996f5470df01fa7c11b193afac2fad3ac808151b43d3f5c9d05a4
title: CalcMatrixColumnRange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/lookup-tables/sforce-api-objects-calcmatrixcolumnrange.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-calcmatrixcolumnrange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a0784da3e8a14c1872eee735ec370292df1790f8655180f89666b3deb4188fa
products:
  - Industry Solutions
---

# CalcMatrixColumnRange

Represents information about a value in a decision matrix column when the column is of the type number range or text range. This object is available in API version 59.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CalculationMatrixColumnId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the decision matrix column associated with the column range value.

  This field is a relationship field.

- **Relationship Name**: CalculationMatrixColumn
- **Relationship Type**: Lookup
- **Refers To**: CalculationMatrixColumn

### CalculationMatrixVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The decision matrix version ID asociated with the column range value.

  This field is a relationship field.

- **Relationship Name**: CalculationMatrixVersion
- **Relationship Type**: Lookup
- **Refers To**: CalculationMatrixVersion

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The name of the decision matrix column.

### Occurrence

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The number of times a range value is used in a decision matrix version.

### RangeStartValue

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The value that defines the start of a range.
