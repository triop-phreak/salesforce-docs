---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b83654ec64f99a4c3217abf5565ec9fc0b2ba1b09d345359e689a8a8e309088f
title: BatchDataSource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/tooling-api-objects-batchdatasource.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-batchdatasource.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f16ea62f0e25121643a36da8a11cc5c520360c6322f7277de411e108e063eec0
products:
  - Industry Solutions
---

# BatchDataSource

Represents the source of information from which a batch job retrieves records for processing. This object is available in API version 66.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules

To know the permissions needed to access this object, See [User Permissions for Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm).

## Fields

### BatchJobDefinitionId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The ID of the batch job definition associated with batch data source.

  This field is a relationship field.

- **Relationship Name**: BatchJobDefinition
- **Relationship Type**: Master-detail
- **Refers To**: BatchJobDefinition (the master object)

### CriteriaJoinCondition

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The logic that's used to decide how data source records are filtered.

### CriteriaJoinType

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description**: Specifies the criteria type used to filter data source records.
- **Default value**: `all`
- **Possible values**:

  - `all`—All conditions are met (AND)
  - `any`—Any condition is met (OR)
  - `custom`—Customize the logic
  - `none`—No conditions are met

### DataSourceType

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the type of data source.
- **Possible values**:

  - `MultipleSobjects`
  - `SingleSobject`
  - `File`

### RelatedSobjects

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The list of objects that are used as data sources for the batch job definition.

### SourceFieldName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The field from the source object that's used to run the batch job.

### SourceTableName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The name of the object from which records are processed by the batch job.
