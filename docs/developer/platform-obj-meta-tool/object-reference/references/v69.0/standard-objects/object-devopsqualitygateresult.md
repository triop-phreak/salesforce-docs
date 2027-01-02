---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa3aba9aa098947188f68d41bda471ae3c7a7e42ba3faab8e1b31e0a4004e43f
title: DevopsQualityGateResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopsqualitygateresult.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsqualitygateresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f4ccf33ff819fcce8bcbac32a6f84f16e3140a0ddab743e222885e3780fe7321
products:
  - Salesforce Platform
---

# DevopsQualityGateResult

Stores the outcome of a quality gate evaluation performed during a test suite execution. It records the overall status of the quality gate and associates the result with both the quality gate definition and the corresponding test suite execution. This object enables tracking, reporting, and auditing of quality gate compliance before a deployment progresses through the DevOps pipeline.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsQualityGateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** References the quality gate evaluated for this result record.
- **Relationship name:** DevopsQualityGate
- **Relationship type:** masterdetail
- **Refers to:** [DevopsQualityGate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsqualitygate.html)

### DevopsTestSuiteExecutionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** References the test suite execution associated with this quality gate evaluation.
- **Relationship name:** DevopsTestSuiteExecution
- **Relationship type:** relationship
- **Refers to:** [DevopsTestSuiteExecution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuiteexecution.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated unique identifier for the quality gate result record.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates the overall outcome of the quality gate evaluation.

The default value is `Passed`.
- **Possible values:**
  - **Error** — Error
  - **Failed** — Failed
  - **InProgress** — InProgress
  - **Passed** — Passed (default)
- **Default value:** Passed

