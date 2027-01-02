---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 344d9e6d13470335d187e134579d868b31751514ec1f30831e2adafbd8f4bf3d
title: DevopsTestSuiteExecution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopstestsuiteexecution.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuiteexecution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 835d4f5a72b14f036670fd088700c070d068b57dc2d7f29cf1d5201ca8896846
products:
  - Salesforce Platform
---

# DevopsTestSuiteExecution

Records the individual execution lifecycle, results, and metrics of a specific test suite within a DevOps pipeline stage. It tracks granular outcomes like code coverage, pass/fail rates, and links directly back to the overarching test suite group.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Coverage

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The automated code coverage percentage for example, Apex test coverage, achieved during this specific test suite execution.

### DevopsTestSuiteGroupExecId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** References the parent `DevopsTestSuiteGroupExec` record that coordinates this and other related test suite executions within the pipeline stage.
- **Relationship name:** DevopsTestSuiteGroupExec
- **Relationship type:** relationship
- **Refers to:** [DevopsTestSuiteGroupExec](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuitegroupexec.html)

### DevopsTestSuiteId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the definition of the `DevopsTestSuite` being executed.

This field is a relationship field.
- **Relationship name:** DevopsTestSuite
- **Relationship type:** relationship
- **Refers to:** [DevopsTestSuite](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuite.html)

### DevopsTestSuiteStageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the specific stage configuration or environment step (DevopsTestSuiteStage) where this execution takes place.

This field is a relationship field.
- **Relationship name:** DevopsTestSuiteStage
- **Relationship type:** relationship
- **Refers to:** [DevopsTestSuiteStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuitestage.html)

### ExecutionEndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the test suite finished executing. This field remains null while the execution is actively `InProgress`.

### ExecutionStartTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The precise date and time when the execution of this test suite commenced.

### ExternalIdRef

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique identifier used to map or reference this test run to an external CI/CD engine, testing framework, or third-party tool execution ID.

### FailureCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of individual test cases or assertions that failed during this test suite run.

### FailureRate

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The calculated percentage of failed tests relative to the total number of tests run in this suite.

### LearnMore

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A URL pointing to supplemental documentation, internal run logs, or troubleshooting guides relevant to this test suite execution.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A system-generated unique auto-number identifier assigned to the test suite execution record.

### QualityGateStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Represents the final evaluation outcome of any automated quality policies or compliance criteria established for this test suite.

The default value is `Passed`.
- **Possible values:**
  - **Error** — Error
  - **Failed** — Failed
  - **InProgress** — InProgress
  - **Passed** — Passed (default)
- **Default value:** Passed

### ReportUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The web link to the complete, detailed test execution report or artifacts (e.g., JUnit XML, HTML dashboard) generated by the runner.

### ResultDetails

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A raw block of summary text, error logs, stack traces, or console output detailing why a test failed or stalled.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The operational state of the test suite run execution process itself.

The default value is `Passed`.
- **Possible values:**
  - **Error** — Error
  - **Failed** — Failed
  - **InProgress** — InProgress
  - **Passed** — Passed (default)
- **Default value:** Passed

### SuccessCount

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of individual test cases or assertions that completed successfully without errors.

### SuccessRate

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The calculated percentage of passing tests relative to the total number of tests run in this suite.

