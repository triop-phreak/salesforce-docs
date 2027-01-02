---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cfd48d581262224949b983d73881a38f122daf17ce601d8b2869e910b596a296
title: DevopsWkItmTstSteGrpExec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopswkitmtststegrpexec.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopswkitmtststegrpexec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59618c1939c884e2111bbde2ab6430af4b56f8be7ba5220fd7abbe7f2f325ae8
products:
  - Salesforce Platform
---

# DevopsWkItmTstSteGrpExec

Represents the association between a DevOpsWork Item and a DevOpsTestSuiteGroupExecution. This object is used to track which work items are linked to specific test suite group execution records, enabling traceability between development work and test execution activities within the DevOps lifecycle.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsTestSuiteGroupExecId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** References the Lifecycle centre Test Suite Group Execution associated with this record.

This field is a relationship field.
- **Relationship name:** DevopsTestSuiteGroupExec
- **Relationship type:** relationship
- **Refers to:** [DevopsTestSuiteGroupExec](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuitegroupexec.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The system-generated unique identifier for the record.

### WorkItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** References the work item linked to this test suite group execution record.
- **Relationship name:** WorkItem
- **Relationship type:** relationship
- **Refers to:** [WorkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workitem.html)

