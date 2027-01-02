---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b26e028de0782939d99201cc63c975050da92eabc6bc8dc351d2ae1fcca61c7
title: DevopsTestExecution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopstestexecution.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestexecution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb53dce32d2849e436f2770ebfed0b9e88b16fdcf6c4b6cc4c10cd192007104d
products:
  - Salesforce Platform
---

# DevopsTestExecution

Tracks the execution of individual tests within a test suite execution. It records execution timing, status, results, severity, error messages, and related reporting information, enabling teams to monitor, analyze, and troubleshoot test outcomes as part of the Lifecycle testing process.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsTestId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** References the test definition associated with this execution record.
- **Relationship name:** DevopsTest
- **Relationship type:** relationship
- **Refers to:** [DevopsTest](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstest.html)

### DevopsTestSuiteExecutionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** References the test suite execution that contains this test execution.
- **Relationship name:** DevopsTestSuiteExecution
- **Relationship type:** relationship
- **Refers to:** [DevopsTestSuiteExecution](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuiteexecution.html)

### ExecutionEndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Stores the date and time when the test execution completed.

### ExecutionStartTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** Stores the date and time when the test execution started.

### ExternalTestRef

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores the identifier or reference of the test in an external testing system.

### LearnMore

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores a URL that provides additional information or guidance related to the test result.

### Message

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores a summary message or outcome associated with the test execution.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated unique identifier for the test execution record.

### ReportUrl

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores a URL linking to the detailed execution report.

### ResultDetails

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores detailed information about the execution results, including failures and outcomes.

### SampleCode

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores sample code, snippets, or examples related to the test execution result.

### Severity

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Indicates the severity level associated with the test result. Possible values range from 5 (lowest) to 1 (highest). The default value is 5.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the current execution status of the test.

The default value is `Passed`.
- **Possible values:**
  - **Error** — Error
  - **Failed** — Failed
  - **InProgress** — InProgress
  - **Passed** — Passed (default)
- **Default value:** Passed

