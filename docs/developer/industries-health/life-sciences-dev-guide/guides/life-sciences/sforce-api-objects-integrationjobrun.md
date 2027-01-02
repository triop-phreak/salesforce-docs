---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d91c82e001e92169479ed9e5d5ec11ad848463f2133d346c7f8ecde090464f0a
title: IntegrationJobRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-integrationjobrun.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-integrationjobrun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c861bd3673cb30fd02a11c11640e309791704b8b92491a1b8164ee542c6f72e2
products:
  - Life Sciences
---

# IntegrationJobRun

Represents the statistical details of asynchronous integration jobs that are run on the system. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ChangeEndRange

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The identifier for the end of the incremental execution of the job.

### ChangeStartRange

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The identifier for the start of the incremental execution of the job.

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date when the job was completed.

### JobAdditionalInfo

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Additional information on the job, for example, the country to which the job is applied.

### JobExectionSummary

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The summary of the job, such as the downloaded record types with the count and number of failed records.

### JobIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The MuleSoft identifier for the job.

### JobName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The name of the integration job.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp when the current user last accessed this record indirectly, for example, through a list view or related record.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: Timestamp when the current user last viewed the record or list view. If this value is null, and `LastReferenceDate` isn’t null, the user accessed this record or list view indirectly.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the integration job run.

### Origin

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The feature from which the job is initiated.

### OwnerId

- **Type**: reference
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: The owner of the integration job run.

  This field is a polymorphic relationship field.

- **Relationship Name**: Owner
- **Refers To**: Group, User

### StartDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Sort, Update
- **Description**: The date when the job was started.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Specifies the status of the job.

### TotalRecordsFailed

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total number of failed records in the job.

### TotalRecordsProcessed

- **Type**: double
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The total number of processed records in the job.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [IntegrationJobRunFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

  - : Feed tracking is available for the object.

- [IntegrationJobRunHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

  - : History is available for tracked fields of the object.

- [IntegrationJobRunShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

  - : Sharing is available for the object.
