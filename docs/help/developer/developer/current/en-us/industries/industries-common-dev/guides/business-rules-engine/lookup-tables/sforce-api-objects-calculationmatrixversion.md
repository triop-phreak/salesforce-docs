---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f535c81a17471d3d8026a65b66e688e8e3ff3ae4bf230dbadb544b84ff6ccac7
title: CalculationMatrixVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/lookup-tables/sforce-api-objects-calculationmatrixversion.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-calculationmatrixversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7439c6c67c858c0bf83eba9cb70dbac26f37783130e6ca54cabb6d9e256358c
products:
  - Industry Solutions
---

# CalculationMatrixVersion

Defines a version of a Decision Matrix. The label for this object is Decision Matrix Version. This object is available in API version 53.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

Access to Decision Matrices requires Omnistudio licenses.

## Fields

### ApiName

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The API name of the decision matrix version. This field is available in API version 56.0 and later.

### CalculationMatrixId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the Decision Matrix to which this version belongs.

  This is a relationship field.

- **Relationship Name**: CalculationMatrix
- **Relationship Type**: Lookup
- **Refers To**: CalculationMatrix

### DecisionMatrixDefinitionVerId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: The decision matrix definition version associated with this calculation matrix version.

  This field is a relationship field.

- **Relationship Name**: DecisionMatrixDefinitionVer
- **Relationship Type**: Lookup
- **Refers To**: DecisionMatrixDefinitionVersion

### DscnModelNoteExportStatus

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: Indicates the export status of a decision matrix version in the Decision Model and Notation (DMN) format.
- **Possible values**:

  - `Initiated`
  - `InProgress`
  - `Complete`
  - `Failed`

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The last date on which this matrix version is active.

### GroupKey

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: A key for grouping matrix rows in different versions, such as geographic region or product code. Derived from the associated Decision Matrix (CalculationMatrix object).

### GroupKeyValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value of the `GroupKey` for this version. For example, if the `GroupKey` is `Country`, the `GroupKeyValue` can be `United States`.

### IsEnabled

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Specifies whether this version is active.
- **Default value**: `false`

### LoadProcessStatus

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The status of a data upload from a `.csv` file.
- **Possible values**:

  - `Completed`
  - `CompletedWithErrors`
  - `Failed`
  - `InProgress`
  - `Pending`

### MatrixType

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The matrix type, either `Standard` or `Grouped`. A Grouped Decision Matrix groups rows in different Decision Matrix Versions by one or two keys such as geographic region or product code. Derived from the associated Decision Matrix (CalculationMatrix object).

### Name

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: The matrix version name.

### Rank

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: When the invocation time of a matrix call is between the `StartDateTime` and `EndDateTime` of more than one enabled matrix version, the version with the highest `Rank` is chosen.

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The first date on which this matrix version is active.

### SubGroupKey

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: A subkey for grouping matrix rows in different versions, such as geographic region or product code. For example, if the `GroupKey` is `Country`, the `SubGroupKey` can be `State or Province`. Derived from the associated Decision Matrix (CalculationMatrix object).

### SubGroupKeyValue

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The value of the `SubGroupKey` for this version. For example, if the `SubGroupKey` is `State or Province`, the `SubGroupKeyValue` can be `California`.

### VersionNumber

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The version number.
