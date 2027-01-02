---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f3711953339b1ffe1959e79d9d2ab3161a0f62051e56f41acbeabe7f30c5f7dc
title: BatchJobPart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/lsc-sforce-api-objects-batchjobpart.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/lsc-sforce-api-objects-batchjobpart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42a8be03d99bbca6f750580b088ef2308f6f14d7525e700dc0b65b63af7d688d
products:
  - Life Sciences
---

# BatchJobPart

Represents one part of a batch job. This object is available in Life Sciences Cloud in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BatchJobId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The unique identifier of the associated batch job.

  This is a relationship field.

- **Relationship Name**: BatchJob
- **Relationship Type**: Lookup
- **Refers To**: BatchJob

### EndTime

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the batch job part was processed.

### ErrorDescription

- **Type**: string
- **Properties**: Filter, Nillable, Sort
- **Description**: The error message in case the batch job part failed.

### FailedRecordCount

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The number of records that the batch job part couldn't process.

### FailedRecFile

- **Type**: FILE
- **Properties**: Filter, Group, Sort
- **Description**: The file containing failed records downloaded as CSV, JSON, or TXT formats during a Data Processing Engine definition’s run by using CRM Analytics (CRMA) or Data Cloud runtime.

### InputRecordCount

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The number of records that the batch job part must process.

### Name

- **Type**: string
- **Properties**: Filter, Group, idLookup, Sort
- **Description**: The name of the batch job part.

### OutputRecordCount

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The number of records the batch job part has processed.

### ParentBatchJobPartId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The unique identifier of the part batch job part associated with the batch job part.

  This is a relationship field.

- **Relationship Name**: ParentBatchJobPart
- **Relationship Type**: Lookup
- **Refers To**: BatchJobPart

### PrimarySrcObjProcessedCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of output records from the first object in a junction when the source of the batch job is a junction object. This field is available in API version 65.0 when Life Sciences Cloud is enabled.

### RetryCount

- **Type**: int
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The number of times the batch job part is automatically rerun in case it fails.

### SecondarySrcObjProcessedCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of output records from the second object in a junction when the source of the batch job is a junction object. This field is available in API version 65.0 when Life Sciences Cloud is enabled.

### StartTime

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the batch job part's run was started.

### Status

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description**: The status of the batch job part.
- **Possible values**:

  - `Canceled`
  - `Completed`
  - `Failed`
  - `InProgress`

### Type

- **Type**: picklist
- **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: The type of node in case the associated batch job is of the type Calc (Data Processing Engine).
- **Possible values**:

  - `Aggregate`
  - `Append`
  - `Compute`
  - `Custom`
  - `Datasync`
  - `Filter`
  - `Forecast`
  - `Hierarchy`
  - `Join`
  - `Slice`
  - `Source`
  - `Transform`
  - `Writeback`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BatchJobPartFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Change events are available for the object.

- [BatchJobPartHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : Feed tracking is available for the object.
