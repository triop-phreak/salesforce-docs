---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1d05ca9a05f34104d467c36ee8d155061864b092911c373c5023ded37e739cf9
title: BatchDataSrcFilterCriteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/tooling-api-objects-batchdatasrcfiltercriteria.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-batchdatasrcfiltercriteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 85765e5488e9829d926b8b147e8facdf4b0f380271c024c1186f52abb9f04592
products:
  - Industry Solutions
---

# BatchDataSrcFilterCriteria

Represents the details of a condition in the filter criteria used to retrieve records from the data source of a batch job. This object is available in API version 66.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules

To know the permissions needed to access this object, See [User Permissions for Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm).

## Fields

### BatchDataSourceId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The ID of the batch data source associated with the batch data source filter criteria.

  This field is a relationship field.

- **Relationship Name**: BatchDataSource
- **Relationship Type**: Master-detail
- **Refers To**: BatchDataSource (the master object)

### DomainObjectName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the object that contains the field that's used in the filter criteria condition.

### DynamicValueType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the data type of the input variable that's used in the filter criteria condition.
- **Possible values**:

  - `boolean`
  - `currency`
  - `date`
  - `datetime`
  - `double`
  - `integer`
  - `long`
  - `number`
  - `picklist`
  - `reference`
  - `string`

### FieldName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The name of the field that's used in the filter criteria condition.

### FieldPath

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The patch of the related object field that's used in the filter criteria condition.

### FieldValue

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The value of the specified field used to filter records of the data source.

### FilterCriteriaSequence

- **Type**: int
- **Properties**: Filter, Group, Sort
- **Description**: The sequence number of the condition in the filter criteria.

### IsDynamicValue

- **Type**: boolean
- **Properties**: Defaulted on create, Filter, Group, Sort
- **Description**: Indicates whether the value of the filter criteria condition is provided by an input variable.
- **Default value**: `false`

### Operator

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: Specifies the operator used in the filter criteria condition.
- **Possible values**:

  - `equals`—Equals
  - `excludes`—Excludes
  - `greaterThan`—Greater Than
  - `greaterThanOrEqualTo`—Greater Than Or Equal To
  - `in`—In
  - `includes`—Includes
  - `isNotNull`—Is Not Null
  - `isNull`—Is Null
  - `lessThan`—Less Than
  - `lessThanOrEqualTo`—Less Than Or Equal To
  - `like`—Like
  - `notEquals`—Not Equals
  - `notIn`—Not In
