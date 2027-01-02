---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5e32beb020ea1e0294eec44540264150004207b4588658c88e87c924f80134b
title: DevopsPipelineStageTrigger
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-devopspipelinestagetrigger.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestagetrigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9bfbe56e7a754a9379a22464bcf847c549e3eefe82b3206754e3cbc59d034853
products:
  - Salesforce Platform
---
# DevopsPipelineStageTrigger

Defines trigger points within a pipeline stage where automated validations, test suite executions, and quality gate evaluations can be initiated. It tracks execution history, trigger type, associated records, and the number of linked test suites and quality gates, enabling organizations to enforce testing and quality controls at specific stages of the deployment lifecycle.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### LastExecutionStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the status of the most recent trigger execution.

The default value is `Passed`.
- **Possible values:**
  - **Error** — Error
  - **Failed** — Failed
  - **InProgress** — InProgress
  - **Passed** — Passed (default)
- **Default value:** Passed

### LastExecutionTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Stores the date and time when the trigger was most recently executed.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Stores the name of the pipeline stage trigger.

### QualityGateCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores the number of quality gates associated with this trigger.

### RelatedRecordId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the pipeline or pipeline stage associated with this trigger.
- **Relationship name:** RelatedRecord
- **Relationship type:** polymorphic
- **Refers to:** [DevopsPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipeline.html), [DevopsPipelineStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestage.html)

### TestSuiteCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores the number of test suites associated with this trigger.

### TriggerType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies when the trigger is executed within the pipeline lifecycle.

The default value is `Pre-Promote`.
- **Possible values:**
  - **Post-Promote** — Post-Promote
  - **Pre-Promote** — Pre-Promote (default)
  - **Review** — Review
- **Default value:** Pre-Promote

