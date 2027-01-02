---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9a0e955c2db3e629b6062a1009fe6e8c60276053683946bb2b6b25efacaabec
title: FlexQueueItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-flexqueueitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-flexqueueitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4344ddbd44ea4e38a8538e6f522b16f13fbed964b1d9116523d8f5005edee4bc
products:
  - Salesforce Platform
---
# FlexQueueItem

Represents an asynchronous Apex job in the Apex flex queue. Provides information about the job type and flex queue position of the AsyncApexJob.

## Version

Introduced in API version 36.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- In API version 49.0 and later, users must have the View Setup and Configuration permission to access this object.

## Fields

### AsyncApexJobId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of an [AsyncApexJob](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncapexjob.md) that’s waiting in the flex queue.

This is a relationship field.
- **Relationship name:** AsyncApexJob
- **Relationship type:** relationship
- **Refers to:** [AsyncApexJob](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncapexjob.html)

### FlexQueueItemId

- **Type:** id
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The primary key for this FlexQueueItem.

### JobPosition

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** The position in the flex queue of the waiting job. The highest-priority job in the queue is at position 0.

### JobType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of the job.

Currently, queries are supported only on `BatchApex` jobs.
- **Possible values:**
  - **ApexToken** — ApexToken
  - **BatchApex** — BatchApex
  - **BatchApexWorker** — BatchApexWorker
  - **Future** — Future
  - **Queueable** — Queueable
  - **ScheduledApex** — ScheduledApex
  - **SharingRecalculation** — SharingRecalculation
  - **TestRequest** — TestRequest
  - **TestWorker** — TestWorker

## Usage

To find the position of an AsyncApexJob in the flex queue, query `JobPosition`. For example:

```
SELECT JobPosition FROM FlexQueueItem WHERE JobType = 'BatchApex' AND AsyncApexJobId = '707xx000000DABC'
```

To find the job at a given position, query `AsyncApexJobId`. For example:

```
SELECT AsyncApexJobId FROM FlexQueueItem WHERE JobType = 'BatchApex' AND JobPosition = '2'
```

To find all batch jobs in the flex queue, query `JobType`. To get other information about the jobs, include AsyncApexJob in your query. For example:

```
SELECT JobType, JobPosition, AsyncApexJob.ApexClass.Name, AsyncApexJob.CreatedDate,
    AsyncApexJob.CreatedById FROM FlexQueueItem WHERE JobType='BatchApex' AND
    AsyncApexJob.ApexClass.Name LIKE '%BatchAJob%' ORDER BY JobPosition DESC
```

