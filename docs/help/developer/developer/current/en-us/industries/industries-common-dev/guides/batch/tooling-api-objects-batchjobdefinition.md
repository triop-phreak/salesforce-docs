---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e5e843d9d66d96386ea4d81a9bd6b76709f2fcd7c0c3547b019a5ba638e61737
title: BatchJobDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/tooling-api-objects-batchjobdefinition.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/tooling-api-objects-batchjobdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59906f8c5dc3bbf07eb70f3778bc9965a2fd0a7f2c7e7ce7d0b4c0b44f55642a
products:
  - Industry Solutions
---

# BatchJobDefinition

Represents the definition of a batch job. This object is available in API version 51.0 and later.

**note:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Supported SOAP API Calls

`describeSObjects()`, `query()`, `retrieve()`

## Supported REST API Methods

`GET, HEAD, Query`

## Special Access Rules

To know the permissions needed to access this object, See [User Permissions for Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm) or [User Permissions for Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm).

## Fields

### Description

- **Type**: textarea
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The description of the batch job definition.

### DeveloperName

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The developer name of the batch job.

### Language

- **Type**: picklist
- **Properties**: Filter, Group, Restricted picklist, Sort
- **Description**: The language in which the batch job is created.

### MasterLabel

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The label of the batch job.

### ProcessGroup

- **Type**: string
- **Properties**: Filter, Group, Sort
- **Description**: The group or team that's using the batch job. This field is only applicable to Batch Management jobs.

### Status

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description**: The status of the batch job.
- **Default value**: `Inactive`
- **Possible values**:

  - `Active`
  - `Inactive`

### Type

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description**: Specifies the type of batch job.

  When Data Processing Engine or Batch Management is available in a Salesforce org, the default values are _Calc_ or _Flow_ respectively. Other types may be available to you depending on the licenses available in your org.

- **Possible values**:

  - `Calc`
  - `Flow`
