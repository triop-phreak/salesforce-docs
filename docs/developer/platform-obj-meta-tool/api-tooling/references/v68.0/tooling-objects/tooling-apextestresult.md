---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2164c14dd0ac868e23f3126170cd57a51f6c6335c2190d89b7df26bcce20df28
title: ApexTestResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-apextestresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ece3987422cfb70a361d8e6e7edc8611e428060f811774f16c16b2b8cfeef0a
products:
  - Salesforce Platform
---
# ApexTestResult

Represents the result of an Apex test method execution.

## Version

Introduced in API version 23.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ApexClassId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Apex class whose test methods were executed.
- **Relationship name:** ApexClass
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexclass.html)

### ApexLogId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Points to the `ApexLog` for this test method execution if debug logging is enabled; otherwise, `null`.
- **Relationship name:** ApexLog
- **Relationship type:** relationship
- **Refers to:** [ApexLog](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apexlog.html)

### ApexTestRunResultId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 37.0
- **Description:** The ID of the [ApexTestRunResult](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestrunresult.md) that represents the entire test run.
- **Relationship name:** ApexTestRunResult
- **Relationship type:** relationship
- **Refers to:** [ApexTestRunResult](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestrunresult.html)

### AsyncApexJobId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Points to the `AsyncApexJob` that represents the entire test run.

This field points to the same object as `ApexTestQueueItem.ParentJobId`.
- **Relationship name:** AsyncApexJob
- **Relationship type:** relationship
- **Refers to:** AsyncApexJob

### IsTestSetup

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Indicates if the results are for a test setup method. The default is false.
- **Default value:** false

### Message

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The exception error message if a test failure occurs; otherwise, `null`.

### MethodName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the test method.

### Outcome

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The result of the test.
- **Possible values:**
  - **Pass** — Pass
  - **Fail** — Fail
  - **CompileFail** — CompileFail
  - **Skip** — Skip

### QueueItemId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Points to the [ApexTestQueueItem](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestqueueitem.md) which is the class that this test method is part of.
- **Relationship name:** QueueItem
- **Relationship type:** relationship
- **Refers to:** [ApexTestQueueItem](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestqueueitem.html)

### RunTime

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 37.0
- **Description:** The time it took the test method to run, in seconds.

### StackTrace

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The Apex stack trace if the test failed; otherwise, `null`.

### TestCategory

- **Type:** string
- **Required:** No
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Description:** The category of the test class.

Possible values are:

- `Apex`–run Apex tests.
- `Flow`–run flow tests.
- `IntegrationTest`–run integration tests. This field is available as a Developer Preview in API version 67.0 and later. See [Apex Integration Tests for Agentforce and Data 360 Services (Developer Preview)](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_integration_testing.htm) in the Apex Developer Guide.

### TestName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The name of the test class.

### TestNamespace

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The namespace of the test class.

Apex tests are in the default namespace, so the`TestNamespace` value for Apex tests is `null`.

Flow tests are in the [FlowTesting](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_flowtesting.htm) namespace. If a flow test is in a namespaced package or org, the `TestNamespace` value is `FlowTesting.<NamepacePrefix>`.

### TestTimestamp

- **Type:** datetime
- **Required:** No
- **Properties:** Create, Filter, Sort, Update
- **Description:** The start time of the test method.

## Usage

You can query the fields of the ApexTestResult record that corresponds to a test method executed as part of an Apex class execution.

Each ApexTestResult record represents a single test method execution. For example, if an Apex test class contains six test methods, six ApexTestResult records are created. These records are in addition to the ApexTestQueueItem record that represents the Apex class.

Each ApexTestResult record has an associated ApexTestResultLimits record, which captures the Apex limits used during execution of the test method.

For example code, see [ApexTestQueueItem](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestqueueitem.md).

