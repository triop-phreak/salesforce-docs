---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 387d92e8578827c966bd9033c6229cba26406c692288ef8e5e5bdc49a5d8a4aa
title: ApexTestResultLimits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects/tooling-apextestresultlimits.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestresultlimits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d3cae37ce9e65edfa0c77753c12e891a1b35ad4f79e41442bdc8f548f768f25
products:
  - Salesforce Platform
---
# ApexTestResultLimits

Captures the Apex test limits used for a particular test method execution. An instance of this object is associated with each ApexTestResult object.

## Version

Introduced in API version 37.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### ApexTestResultId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the associated ApexTestResult object.
- **Relationship name:** ApexTestResult
- **Relationship type:** masterdetail
- **Refers to:** [ApexTestResult](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestresult.html)

### AsyncCalls

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of asynchronous calls made during the test run.

### Callouts

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of callouts made during the test run.

### Cpu

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The amount of CPU used during the test run, in milliseconds.

### Dml

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of DML statements made during the test run.

### DmlRows

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of rows accessed by DML statements during the test run.

### Email

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of email invocations made during the test run.

### LimitContext

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates whether the test run was synchronous or asynchronous.

### LimitExceptions

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates whether your org has any limits that differ from the default limits.

### MobilePush

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of mobile push calls made during the test run.

### QueryRows

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of rows queried during the test run.

### Soql

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of SOQL queries made during the test run.

### Sosl

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of SOSL queries made during the test run.

## Usage

The ApexTestResultLimits object is populated for each test method execution, and it captures the limits used between the `Test.startTest()` and `Test.stopTest()` methods. If `startTest()` and `stopTest()` aren’t called, limits usage is not captured. Note the following:

- The associated test method must be run asynchronously.
- Limits for asynchronous Apex operations (batch, scheduled, future, and queueable) that are called within test methods are not captured.
- Limits are captured only for the default namespace.

