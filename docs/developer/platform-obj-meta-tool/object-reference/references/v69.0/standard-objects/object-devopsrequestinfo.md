---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 967361754ad3ae78b2fefde5783c811533d50655d05d12f55c16331d27cd8b68
title: DevopsRequestInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopsrequestinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsrequestinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfe2a6f1561eb15bbcae37693a55ca7a8b5868d7c0697b0fe671206d70259f46
products:
  - Salesforce Platform
---

# DevopsRequestInfo

Represents a specific request for a Lifecycle Center operation, such as a commit, deploy, promotion, rebase, or back sync, and tracks its overall status and outcome.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### ErrorDetails

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Provides detailed information if the requested operation encounters an error.

### Message

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A status message or summary description regarding the current state of the request.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The unique identifier for the request info record.

### OperationType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Indicates the specific type of Lifecycle Center action performed.

The default value is `PROMOTE`.
- **Possible values:**
  - **BACK_SYNC** — BACK_SYNC
  - **COMMIT** — COMMIT
  - **DEPLOY** — DEPLOY
  - **INSPECT** — INSPECT
  - **MIGRATE** — MIGRATE
  - **PROMOTE** — PROMOTE (default)
  - **REBASE** — REBASE
  - **REBASE_AND_COMBINE** — REBASE_AND_COMBINE
  - **SWAP** — SWAP
  - **TEST_ONLY** — TEST_ONLY
  - **TEST_RESUME** — TEST_RESUME
- **Default value:** PROMOTE

### ParentRequestInfoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of a parent request info record, used for tracking related or suboperations.

This field is a relationship field.
- **Relationship name:** ParentRequestInfo
- **Relationship type:** relationship
- **Refers to:** [DevopsRequestInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsrequestinfo.html)

### RequestCompletionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the requested operation was completed.

### RequestToken

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A unique token used to correlate the request with external source control systems or event processing.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The current state of the DevOps request.

The default value is `NEW`.
- **Possible values:**
  - **CANCELLED** — CANCELLED
  - **ERROR** — ERROR
  - **FINALIZING** — FINALIZING
  - **INTERRUPTED** — INTERRUPTED
  - **IN_PROGRESS** — IN_PROGRESS
  - **NEW** — NEW (default)
  - **SUCCESS** — SUCCESS
- **Default value:** NEW

## Usage

Use this object to monitor the lifecycle of asynchronous Lifecycle Center operations. For example, when you promote a work item or run a back sync, Lifecycle Center creates a DevopsRequestInfo record to manage that specific operation. It acts as a central point for tracking whether an operation is still in progress, has succeeded, or requires troubleshooting due to an error. If a promotion or commit appears stalled, you can query this object to find the associated result and determine if the external services completed the task successfully.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsRequestInfoChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [DevopsRequestInfoFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DevopsRequestInfoHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DevopsRequestInfoOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [DevopsRequestInfoShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

