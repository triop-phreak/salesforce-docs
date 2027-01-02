---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 75e0774b8b57eb7eefa2138ee1104cf72a2303099bb35c49b4571e2af6951fb3
title: AiJobRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-aijobrun.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aijobrun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 075d60bbbb7f0a66c233dc31337853d0960983e08a4f10f04ca25d79c1e169a6
products:
  - Salesforce Platform
---
# AiJobRun

Represents an execution instance of an AI job. This object tracks the overall status and manages the lifecycle of the job from initiation to completion.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### EndTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time when the job run ends.

### ErrorCode

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** If the job run fails, this field indicates the specific error that occurred.

### ErrorMessage

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Contains a detailed, human-readable message that explains the reason for the job run failure.

### JobType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Defines the job's logic.
- **Possible values:**
  - **PromptTemplate** — PromptTemplate

### Label

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A user-defined name or label for the job run, which can be used for identification and tracking.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique, system-generated identifier for the `AiJobRun` record.

### StartTime

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The time when the job run's status changes to `InProgress`.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Tracks the lifecycle of the job run.
- **Possible values:**
  - **New** — New
  - **ReadyToStart** — ReadyToStart
  - **Queued** — Queued
  - **InProgress** — InProgress
  - **Completed** — Completed
  - **Failed** — Failed
  - **Aborted** — Aborted
  - **Archived** — Archived

### Target

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A metadata field used to specify job-specific details, such as a `PromptTemplateId`, `PromptTemplateName`, or `ModelId`. This provides further context for the job execution.

