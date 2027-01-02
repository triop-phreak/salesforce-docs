---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be81f41dc6fda9d5becc4f4487e66711f5d5ebc27a3596c48de1df192e1d7cdf
title: ApexTestResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apextestresult.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: efa7b8050864a5961e09ecb2fbe253c6c0a32d245befccf3c27aebef9c935cd4
products:
  - Salesforce Platform
---

# ApexTestResult

Repres ents the result of an Apex test method execution.

## Version

Introduced in API version 23.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- In API version 49.0 and later, users must have the View Setup and Configuration permission to access this object.

## Fields

### ApexClassId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The Apex class whose test methods were executed.

This is a relationship field.
- **Relationship name:** ApexClass
- **Relationship type:** relationship
- **Refers to:** [ApexClass](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexclass.html)

### ApexLogId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Points to the ApexLog for this test method execution if debug logging is enabled; otherwise, `null`.

This is a relationship field.
- **Relationship name:** ApexLog
- **Relationship type:** relationship
- **Refers to:** [ApexLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apexlog.html)

### ApexTestRunResultId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 37.0
- **Description:** The ID of the [ApexTestRunResult](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestrunresult.md) that represents the entire test run.

This is a relationship field.
- **Relationship name:** ApexTestRunResult
- **Relationship type:** relationship
- **Refers to:** [ApexTestRunResult](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestrunresult.html)

### AsyncApexJobId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Points to the AsyncApexJob that represents the entire test run.

This field points to the same object as [`ApexTestQueueItem.ParentJobId`](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestqueueitem.md).

This is a relationship field.
- **Relationship name:** AsyncApexJob
- **Relationship type:** relationship
- **Refers to:** [AsyncApexJob](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncapexjob.html)

### IsTestSetup

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 61.0
- **Description:** Indicates if the results are for a test setup method. The default is false.
- **Default value:** false

### Message

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The exception error message if a test failure occurs; otherwise, `null`.

### MethodName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The test method name.

### Outcome

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The result of the test method execution. Can be one of these values:

- Pass
- Fail
- CompileFail
- Skip

### QueueItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Points to the [ApexTestQueueItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestqueueitem.md), which is the class that this test method is part of.

This is a relationship field.
- **Relationship name:** QueueItem
- **Relationship type:** relationship
- **Refers to:** [ApexTestQueueItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestqueueitem.html)

### RunTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 37.0
- **Description:** The time it took the test method to run, in milliseconds.

### StackTrace

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The Apex stack trace if the test failed; otherwise, `null`.

### TestCategory

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 67.0
- **Description:** The category of the test class.

Possible values are:

- `Apex`—run Apex tests.
- `Flow`—run flow tests.
- `IntegrationTest`—run integration tests. This field is available as a Developer Preview in API version 67.0 and later. See [Apex Integration Tests for Agentforce and Data 360 Services (Developer Preview)](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_testing_integration_testing.htm) in the Apex Developer Guide.

### TestName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The name of the test class.

### TestNamespace

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 65.0
- **Description:** The namespace of the test class.

Apex tests are in the default namespace, so the`TestNamespace` value for Apex tests is `null`.

Flow tests are in the [FlowTesting](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_flowtesting.htm) namespace. If a flow test is in a namespaced package or org, the `TestNamespace` value is `FlowTesting.<NamepacePrefix>`.

### TestTimestamp

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The start time of the test method.

## Usage

You can query the fields of the `ApexTestResult` record that corresponds to a test method executed as part of an Apex class execution.

Each `ApexTestResult` record represents a single test method execution. For example, if an Apex test class contains six test methods, six `ApexTestResult` records are created. These records are in addition to the `ApexTestQueueItem` record that represents the Apex class.

Each ApexTestResult record has an associated [ApexTestResultLimits](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestresultlimits.md) record, which captures the Apex limits used during execution of the test method.

