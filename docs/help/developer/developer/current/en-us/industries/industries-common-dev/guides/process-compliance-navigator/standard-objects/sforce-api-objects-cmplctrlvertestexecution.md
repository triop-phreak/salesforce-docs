---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bacf8a8c00b12f673428d1f059c6f7ec11f27724d9a796944e73ccc3c97c4c9e
title: CmplCtrlVerTestExecution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/process-compliance-navigator/standard-objects/sforce-api-objects-cmplctrlvertestexecution.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/sforce-api-objects-cmplctrlvertestexecution.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94e0ccd417108afd7e0589d074b46183f9dfed67d385f1a3ef5bef548affba17
products:
  - Industry Solutions
---

# CmplCtrlVerTestExecution

Represents the details captured during the execution of a compliance control test. Details include execution status, results, timing, and recommendations. This object is available in API version 66.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CmplControlVersionTestId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the associated compliance control version test.

  This field is a relationship field.

- **Relationship Name**: CmplControlVersionTest
- **Relationship Type**: Master-detail
- **Refers To**: CmplControlVersionTest (the master object)

### EffectivenessScore

- **Type**: percent
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The effectiveness score based on the test execution results.

### ExecutionDateTime

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date and time when the compliance test execution was completed.

### ExecutionResult

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The result of the compliance control test execution.
- **Possible values**:

  - `Failed`
  - `Passed`

### ExecutionStatus

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the compliance control test execution.
- **Possible values**:

  - `Completed`
  - `Error`
  - `InProgress`—In Progress
  - `NotStarted`—Not Started

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The timestamp when the current user last viewed this record or list view.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name the compliance control test execution.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [CmplCtrlVerTestExecutionChangeEvent](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-change-event.md)

  - : Change events are available for the object.


- [CmplCtrlVerTestExecutionHistory](https://developer.salesforce.com/docs/industries/virtual-calls/api/objects/sforce-api-associated-objects-history.md)

  - : History is available for tracked fields of the object.


