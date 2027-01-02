---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb6d96cfd79bd052bc11ae43af7716876a55160ad4f9d371f99686a4e218b3ba
title: DevopsTestSuiteGroupExec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-devopstestsuitegroupexec.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuitegroupexec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fed1b55992d06cfde7b61bdf9963087d921351dff3961916aac5d17046464e28
products:
  - Salesforce Platform
---
# DevopsTestSuiteGroupExec

Records the execution lifecycle of a test suite group within a DevOps pipeline stage, including execution status, quality gate outcomes, timing information, and deployment request details.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsPipelineStageTriggerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the pipeline stage trigger with which this test suite stage is associated.
- **Relationship name:** DevopsPipelineStageTrigger
- **Relationship type:** relationship
- **Refers to:** [DevopsPipelineStageTrigger](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestagetrigger.html)

### ExecutionEndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the test suite group finished executing. This field remains null (nillable) while the execution is actively In Progress or Pending and is populated immediately upon the completion, failure, or error termination of the run.

### ExecutionStartTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The precise date and time when the execution of the test suite group officially commenced within the DevOps pipeline stage. It is used alongside the end time to calculate the total duration of the test execution lifecycle.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated unique identifier (auto-number) for the DevOps Test Suite Stage record.

### PendingExecutionCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the number of test executions that are still pending within the execution group.

### QualityGateStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Represents the outcome of quality gate validation for the execution group.
- **Possible values:**
  - **Error** — Error
  - **Failed** — Failed
  - **InProgress** — InProgress
  - **Passed** — Passed

### RequestInfoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the DevOps request or deployment request associated with this execution.
- **Relationship name:** RequestInfo
- **Relationship type:** relationship
- **Refers to:** [DevopsRequestInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsrequestinfo.html)

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Represents the overall execution status of the test suite group.
- **Possible values:**
  - **Error** — Error
  - **Failed** — Failed
  - **InProgress** — InProgress
  - **Passed** — Passed

