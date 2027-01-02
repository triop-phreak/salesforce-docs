---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d00f3165ea00b9fc11d34d0066c89cc2fb76b0e40efefe61bdf32a0051a7d294
title: ApexTestQueueItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apextestqueueitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestqueueitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0ac0579614b05622568599395492b67aeafc359daf2e6172c2d596a78598239b
products:
  - Salesforce Platform
---

# ApexTestQueueItem

Represents a single Apex class in the Apex job queue.

## Version

Introduced in API version 23.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- In API version 49.0 and later, users must have the View Setup and Configuration permission to access this object.

## Fields

### ApexClassId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The Apex class whose tests are to be executed.

This is a relationship field.
- **Relationship name:** ApexClass
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### ExtendedStatus

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** The pass rate of the test run.

For example: “(4/6)”. This means that four out of a total of six tests passed.

If the class fails to execute, this field contains the cause of the failure.

### ParentJobId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Points to the AsyncApexJob that represents the entire test run.

If you insert multiple Apex test queue items in a single bulk operation, the queue items share the same parent job. This means that a test run can consist of the execution of the tests of several classes if all the test queue items are inserted in the same bulk operation.
- **Relationship name:** ParentJob
- **Relationship type:** relationship
- **Refers to:** [AsyncApexJob](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncapexjob.html)

### ShouldSkipCodeCoverage

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 43.0
- **Description:** Indicates whether to opt out of collecting code coverage information during Apex test runs.
- **Default value:** false

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the job.1 This status applies to batch jobs in the Apex flex queue.
- **Possible values:**
  - **Holding** — Holding
  - **Queued** — Queued
  - **Preparing** — Preparing
  - **Processing** — Processing
  - **Aborted** — Aborted
  - **Completed** — Completed
  - **Failed** — Failed

### TestRunResultId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Description:** The ID of the associated [ApexTestRunResult](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestrunresult.md) object.
- **Relationship name:** TestRunResult
- **Relationship type:** relationship
- **Refers to:** [ApexTestRunResult](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestrunresult.html)

## Usage

Insert an `ApexTestQueueItem` object to place its corresponding Apex class in the Apex job queue for execution. The Apex job executes the test methods in the class.

To abort a class that is in the Apex job queue, perform an update operation on the ApexTestQueueItem object and set its `Status` field to `Aborted`.

If you insert multiple Apex test queue items in a single bulk operation, the queue items share the same parent job. This means that a test run can consist of the execution of the tests of several classes if all the test queue items are inserted in the same bulk operation.

