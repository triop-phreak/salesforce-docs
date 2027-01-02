---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4150aaf24a81b83fdc97625a8f52036c922c7cf44c6941643f32ab67c57d8e9e
title: BatchJobPartFailedRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/batch/sforce-api-objects-batchjobpartfailedrecord.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-batchjobpartfailedrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d69e2b4a0d9be9005bda789247cfa9db7f22f13bd1e55665eb81d307680af571
products:
  - Industry Solutions
---

# BatchJobPartFailedRecord

Represents records that a batch job part couldn't successfully process. This object is available in API version 51.0 and later.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules

To know the permissions needed to access this object, See [User Permissions for Data Processing Engine](https://help.salesforce.com/s/articleView?id=ind.dpe_setup.htm) or [User Permissions for Batch Management](https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm).

## Fields

### BatchJobId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The unique identifier of the associated batch job.

  This is a relationship field.

- **Relationship Name**: BatchJob
- **Relationship Type**: Lookup
- **Refers To**: BatchJob

### BatchJobPartId

- **Type**: reference
- **Properties**: Filter, Group, Sort
- **Description**: The unique identifier of the associated batch job part.

  This is a relationship field.

- **Relationship Name**: BatchJobPart
- **Relationship Type**: Lookup
- **Refers To**: BatchJobPart

### ErrorDescription

- **Type**: string
- **Properties**: Filter, Nillable, Sort
- **Description**: The error message that indicates why the batch job part couldn't process the records.

### Name

- **Type**: string
- **Properties**: Filter, Group, idLookup, Sort
- **Description**: The name of the batch job part failed record.

### ProcessingGroupKey

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Length**: 100
- **Description**: The field used for creating batch job parts. It can be a Group By field selected from the UI or a Partition Key from the API.

### Record

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The unique identifier of the batch record that processed the failed records.

### RecordName

- **Type**: string
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The name of the record that's associated with the batch job part failed record.

### ResubmittedBatchJobId

- **Type**: reference
- **Properties**: Filter, Group, Nillable, Sort
- **Description**: The batch job used to submit failed records. This field is available in API version 52.0 and later.

  This is a relationship field.

- **Relationship Name**: ResubmittedBatchJob
- **Relationship Type**: Lookup
- **Refers To**: BatchJob

### Status

- **Type**: picklist
- **Properties**: Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description**: Specifies the status of the failed records. This field is available in API version 52.0 and later.
- **Default value**: `Failed`
- **Possible values**:

  - `Failed`
  - `Resubmitted`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [BatchJobPartFailedRecordFeed](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [BatchJobPartFailedRecordHistory](https://developer.salesforce.com/docs/industries/industries-common-dev/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.
