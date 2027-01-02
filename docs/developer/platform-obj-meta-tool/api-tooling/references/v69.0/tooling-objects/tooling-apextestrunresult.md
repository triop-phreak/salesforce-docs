---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a5dca13fd673971cac3e93118400b9f0a4434ea5d26fb027d2158945828c1848
title: ApexTestRunResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects/tooling-apextestrunresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-apextestrunresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 702b887d0e1243512c7b44e387e532b5ebd9296571035f0d295f8b58c891aba7
products:
  - Salesforce Platform
---
# ApexTestRunResult

Contains summary information about all the test methods that were run in a particular Apex job.

## Version

Introduced in API version 37.0.

## Supported SOAP API Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Supported REST API Methods

`DELETE`, `GET`, `HEAD`, `PATCH`, `POST`, `Query`

## Fields

### AsyncApexJobId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The parent Apex job ID for the result.
- **Relationship name:** AsyncApexJob
- **Relationship type:** relationship
- **Refers to:** AsyncApexJob

### ClassesCompleted

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of classes executed during the test run.

### ClassesEnqueued

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The total number of classes enqueued during the test run.

### EndTime

- **Type:** datetime
- **Required:** No
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time at which the test run ended.

### IsAllTests

- **Type:** boolean
- **Required:** No
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether all Apex test classes were run.
- **Default value:** false

### JobName

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** **Reserved for future use.**

### MethodsCompleted

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of methods completed during the test run. This value is updated after each class is run.

### MethodsEnqueued

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of methods enqueued for the test run. This value is initialized before the test runs.

### MethodsFailed

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The total number of methods that failed during this test run. This value is updated after each class is run.

### Source

- **Type:** string
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The source of the test run, such as the Developer Console.

### StartTime

- **Type:** datetime
- **Required:** No
- **Properties:** Create, Filter, Sort, Update
- **Description:** The time at which the test run started.

### Status

- **Type:** picklist
- **Required:** No
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The status of the test run. Can be one of these values:

- Queued
- Preparing
- Processing
- Aborted
- Completed
- Failed
- **Possible values:**
  - **Queued** — Queued
  - **Processing** — Processing
  - **Aborted** — Aborted
  - **Completed** — Completed
  - **Failed** — Failed
  - **Preparing** — Preparing
  - **Holding** — Holding

### TestSetupTime

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 61.0
- **Description:** The time it took the setup methods to run, in milliseconds.

### TestTime

- **Type:** int
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The time it took the test to run, in milliseconds.

### UserId

- **Type:** reference
- **Required:** No
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user who ran the test run.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-user.html)

