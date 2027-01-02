---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 817354cb9188b3aeab7fbc4482fc41bd4b3631a653692c1152966b211594a0f5
title: AsyncApexJob
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-asyncapexjob.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncapexjob.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2adeca4e01ac089c33f331100f8b9e4b316cf9bc2bc185ff83c2204832f4788c
products:
  - Salesforce Platform
---

# AsyncApexJob

Represents an individual Apex sharing recalculation job, a batch Apex job, a method with the `future` annotation, or a job that implements `Queueable` or `Schedulable`. Use this object to query Apex batch jobs in your organization.

## Version

Introduced in API version 13.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- If Apex isn’t running in system mode, users must have the View Setup and Configuration permission to access this object and to enqueue asynchronous Apex jobs.

## Fields

### ApexClassId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the Apex class executing the job. Label is `Class ID`.

This is a relationship field.
- **Relationship name:** ApexClass
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### CompletedDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time when the job was completed.

### CronTriggerId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The ID of the CronTrigger for the AsyncApexJob. This field only applies to ScheduledApex job type. For scheduled jobs created before version 53.0, this field is populated on subsequent execution.

This is a relationship field.
- **Relationship name:** CronTrigger
- **Relationship type:** relationship
- **Refers to:** [CronTrigger](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-crontrigger.html)

### ExtendedStatus

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 19.0
- **Description:** If one or more errors occurred during the batch processing, this field contains a short description of the first error. A more detailed description of that error, along with any subsequent errors, is emailed to the last user who modified the batch class.

### JobItemsProcessed

- **Type:** int
- **Properties:** Filter, Group, Sort
- **Description:** Number of job items processed. Label is `Batches Processed`.

### JobType

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The type of job being processed.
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

### LastProcessed

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 20.0
- **Description:** Last ID that was processed and committed.

### LastProcessedOffset

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 20.0
- **Description:** Offset of the last ID that was processed and committed.

### MethodName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the Apex method being executed. Label is `Apex Method`.

### NumberOfErrors

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total number of batches with a failure. A batch is considered transactional, so any unhandled exceptions constitute an entire failure of the batch. Label is `Failures`.

### ParentJobId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 20.0
- **Description:** For batch Apex jobs that run using chunking implementation, multiple child jobs of type `BatchApexWorker` are created. Each of these child job records contains the job Id of the parent Apex job that started their execution. For batch Apex jobs that run using a non-chunking implementation, child jobs aren’t created.
- **Relationship name:** ParentJob
- **Relationship type:** relationship
- **Refers to:** [AsyncApexJob](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncapexjob.html)

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The status of the job.1 This status applies to batch jobs in the Apex flex queue.
- **Possible values:**
  - **Aborted** — Aborted
  - **Completed** — Completed
  - **Failed** — Failed
  - **Holding** — Holding
  - **Preparing** — Preparing
  - **Processing** — Processing
  - **Queued** — Queued

### TotalJobItems

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total number of batches processed. Each batch contains a set of records. Label is `Total Batches`.

## Usage

Use this object to query Apex batch jobs in your organization.

