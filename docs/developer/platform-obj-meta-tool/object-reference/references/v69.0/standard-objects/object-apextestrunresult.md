---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 715ddfe2910de7e23085054b478e06cea0612a48f4effc357388fbdda8a43751
title: ApexTestRunResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-apextestrunresult.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-apextestrunresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbc1943a34240d9a0062ce5492943473f4498825bda7605aafdcfa784fad611d
products:
  - Salesforce Platform
---

# ApexTestRunResult

Contains summary information about all the test methods that were run in a particular Apex job.

## Version

Introduced in API version 37.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- In API version 49.0 and later, users must have the View Setup and Configuration permission to access this object.

## Fields

### AsyncApexJobId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The parent Apex job ID for the result.

This is a relationship field.
- **Relationship name:** AsyncApexJob
- **Relationship type:** relationship
- **Refers to:** [AsyncApexJob](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asyncapexjob.html)

### ClassesCompleted

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of classes executed during the test run.

### ClassesEnqueued

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The total number of classes enqueued during the test run.

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time at which the test run ended.

### IsAllTests

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether all Apex test classes were run.

### JobName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Reserved for future use.

### MethodsCompleted

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of methods completed during the test run. This value is updated after each class is run.

### MethodsEnqueued

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of methods enqueued for the test run. This value is initialized before the test runs.

### MethodsFailed

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of methods that failed during this test run. This value is updated after each class is run.

### Source

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The source of the test run, such as the Developer Console.

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The time at which the test run started.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the test run. Values include:

- Queued
- Preparing
- Processing
- Aborted
- Completed
- Failed

### TestSetupTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The time it took the setup methods to run, in milliseconds.

### TestTime

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The time it took the test to run, in milliseconds.

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user who ran the test run.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

