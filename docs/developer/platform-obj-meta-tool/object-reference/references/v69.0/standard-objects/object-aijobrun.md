---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b2e8ac65bc9fd89dc7ca210dcb5e64d775ef9c134675c155e88ae3831435ade
title: AiJobRun
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-aijobrun.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-aijobrun.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31e04d6879f4afe0206acfc74e1abe69d63e0186d4930c84e65c1f6ac76de3d2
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

