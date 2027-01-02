---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fed33be1a2e6cefdf9e0090d687b39f208f81156dec479cce9f20377ee7479e0
title: ApexTestResultLimits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apextestresultlimits.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestresultlimits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 310abae40feacb46696c96b2fc5678a3809262d170eea279e523cb055fc29a12
products:
  - Salesforce Platform
---

# ApexTestResultLimits

Captures the Apex test limits used for a particular test method execution. An instance of this object is associated with each ApexTestResult record.

## Version

Introduced in API version 37.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- In API version 49.0 and later, users must have the View Setup and Configuration permission to access this object.

## Fields

### ApexTestResultId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the associated [ApexTestResult](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestresult.md) object.

This is a relationship field.
- **Relationship name:** ApexTestResult
- **Relationship type:** masterdetail
- **Refers to:** [ApexTestResult](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestresult.html)

### AsyncCalls

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of asynchronous calls made during the test run.

### Callouts

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of callouts made during the test run.

### Cpu

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The amount of CPU used during the test run, in milliseconds.

### Dml

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of DML statements made during the test run.

### DmlRows

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of rows accessed by DML statements during the test run.

### Email

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of email invocations made during the test run.

### LimitContext

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates whether the test run was synchronous or asynchronous.

### LimitExceptions

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Indicates whether your org has any limits that differ from the default limits.

### MobilePush

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of mobile push calls made during the test run.

### QueryRows

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of rows queried during the test run.

### Soql

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of SOQL queries made during the test run.

### Sosl

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The number of SOSL queries made during the test run.

## Usage

The ApexTestResultLimits object is populated for each test method execution, and it captures the limits used between the Test.startTest() and Test.stopTest() methods. If startTest() and stopTest() aren’t called, limits usage isn’t captured. Note the following:

- The associated test method must be run asynchronously.
- Limits for asynchronous Apex operations (batch, scheduled, future, and queueable) that are called within test methods aren’t captured.
- Limits are captured only for the default namespace.

