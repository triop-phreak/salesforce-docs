---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a498d1a940caa19638347c8f3a2f0611949ac93c813be51d663b5ece0ffc72f9
title: DevopsActivityLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopsactivitylog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsactivitylog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eb2f055d17ca8f73029babbc0644d27f2514ec81009ed7b8495ff435333be43
products:
  - Salesforce Platform
---

# DevopsActivityLog

Represents the history of activities performed within Lifecycle Center. The object provides visibility into the users, actions, and outcomes.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Activity

- **Type:** string
- **Properties:** Nillable, Sort
- **Description:** A summary of the specific action performed.

### ActivityDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date and time when the activity happened.

### ActivityType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The category of the activity.

The default value is `PROJECT_CREATED`.
- **Possible values:**
  - **BACK_SYNC_COMPLETED** — BACK_SYNC_COMPLETED
  - **BACK_SYNC_STARTED** — BACK_SYNC_STARTED
  - **COMMIT_COMPLETED** — COMMIT_COMPLETED
  - **COMMIT_STARTED** — COMMIT_STARTED
  - **PROMOTION_COMPLETED** — PROMOTION_COMPLETED
  - **PROMOTION_STARTED** — PROMOTION_STARTED
  - **WORK_ITEM_CREATED** — WORK_ITEM_CREATED
  - **WORK_ITEM_STATE_TRANSITION** — WORK_ITEM_STATE_TRANSITION
- **Default value:** PROJECT_CREATED

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Detailed information about the activity, such as commit comments.

### DevopsRequestInfoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the associated `DevopsRequestInfo` record that triggered this activity log entry.

This field is a relationship field.
- **Relationship name:** DevopsRequestInfo
- **Relationship type:** relationship
- **Refers to:** [DevopsRequestInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsrequestinfo.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique identifier for the activity log entry, typically with a DOAL- prefix.

### ParentActivityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of a parent activity log entry, used to group related sub-actions.

This field is a relationship field.
- **Relationship name:** ParentActivity
- **Relationship type:** relationship
- **Refers to:** [DevopsActivityLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsactivitylog.html)

### PerformedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the user who performed the action.

This field is a relationship field.
- **Relationship name:** PerformedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### PipelineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the pipeline associated with this activity.

This field is a relationship field.
- **Relationship name:** Pipeline
- **Relationship type:** relationship
- **Refers to:** [DevopsPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipeline.html)

### PipelineStageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the specific pipeline stage where the activity occurred.

This field is a relationship field.
- **Relationship name:** PipelineStage
- **Relationship type:** relationship
- **Refers to:** [DevopsPipelineStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestage.html)

### ProjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the Lifecycle Center project associated with this activity.

This field is a relationship field.
- **Relationship name:** Project
- **Relationship type:** relationship
- **Refers to:** [DevopsProject](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsproject.html)

### RequestInfoErrorDetails

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 66.0
- **Description:** Error details or logs retrieved from the associated request if the status is FAIL.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The outcome of the activity.

The default value is `SUCCESS`.
- **Possible values:**
  - **FAIL** — FAIL
  - **SUCCESS** — SUCCESS (default)
- **Default value:** SUCCESS

### TestSuiteGroupExecId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** TestSuiteGroupExec
- **Relationship type:** relationship
- **Refers to:** [DevopsTestSuiteGroupExec](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuitegroupexec.html)

### WorkItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the work item related to this activity.

This field is a relationship field.
- **Relationship name:** WorkItem
- **Relationship type:** relationship
- **Refers to:** [WorkItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workitem.html)

## Usage

Use this object to audit activities, troubleshoot errors, and track the history of work items, pipelines, and projects. Lifecycle Center records every operation that occurs, from project creation to final promotion. If an operation fails, the `RequestInfoErrorDetails` field provides specific log information to help pinpoint issues such as merge conflicts or dependency failures.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsActivityLogShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

