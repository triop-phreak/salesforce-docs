---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7b67ecfec725a50b32af86bb161bc2165ebe83090f3a0f60977856bc979f920
title: DisputeQueueJobRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/sforce-api-objects-disputequeuejobrun.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-disputequeuejobrun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccc69c1dcad584f4ff7da9cc106222a677dbaf60fa990bb88f6cac2ea6d4b9cd
products:
  - Financial Services
---

# DisputeQueueJobRun

Represents a job that’s run to fetch the details of the claims. This object is available in API version 61.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### EndDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time until when the job ran.

### FlowInterviewId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The Flow Interview that's associated with the dispute queue job run.

  This field is a relationship field.

- **Relationship Name**: FlowInterview
- **Relationship Type**: Lookup
- **Refers To**: FlowInterview

### JobRunInformation

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The information about the job run, such as status, error message, and so on.

### QueueName

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Specifies the name of the queue from where the claims are retrieved.
- **Possible values**:

  - `AcquirerWorked`
  - `Closed`
  - `IssuerRepresentmentUnworked`
  - `IssuerWorked`
  - `Pending`
  - `PendingDocumentation`
  - `Rejects`
  - `SenderCaseFiling`

### RetrievedClaimCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of claims that were retrieved in the job.

### RetrievedPageCount

- **Type**: int
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The number of pages that were retrieved in the job.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the status of the job.
- **Possible values**:

  - `Completed`
  - `Failed`
  - `Started`
  - `Polled`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [DisputeQueueJobRunChangeEvent](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.

- [DisputeQueueJobRunFeed](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-feed.md)

  - : Feed tracking is available for the object.

- [DisputeQueueJobRunHistory](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.

- [DisputeQueueJobRunOwnerSharingRule](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-ownersharingrule.md)

  - : Sharing rules are available for the object.

- [DisputeQueueJobRunShare](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-associated-objects-share.md)

  - : Sharing is available for the object.
