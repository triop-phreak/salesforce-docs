---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a331689f41fb3253f661ecc974570fc67d3dda89a116db0b1fecfa23e0f37451
title: CalculationMatrixRow
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/lookup-tables/sforce-api-objects-calculationmatrixrow.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-calculationmatrixrow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e7e36fdcd4d5b57d3eda8ad3789b8aa725f9928802aa928aed11fcffaffbea8
products:
  - Industry Solutions
---

# CalculationMatrixRow

Defines a row in a Decision Matrix. The label for this object is Decision Matrix Row. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Access to Decision Matrices requires Omnistudio licenses.

## Fields

### CalculationMatrixVersionId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the Decision Matrix Version to which this row belongs.

  This is a relationship field.

- **Relationship Name**: CalculationMatrixVersion
- **Relationship Type**: Lookup
- **Refers To**: CalculationMatrixVersion

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The last date on which this row version is active. Applicable if `IsVersionEnabled` is `true`.

### InputData

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The input columns and associated values for this row of the matrix.

### IsVersionEnabled

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Specifies whether the associated matrix version is active. Derived from the associated Decision Matrix Version (CalculationMatrixVersion object).
- **Default value**: `false`

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The row name.

### OutputData

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The output columns and associated values for this row of the matrix.

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The first date on which this row version is active. Applicable if `IsVersionEnabled` is `true`.
