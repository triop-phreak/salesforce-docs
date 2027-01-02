---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 719731d98aeaf4ff89aec3da1278081a95ea0df7b9771d1887aa590a132b9fae
title: DevopsPipelnStgProm
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopspipelnstgprom.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelnstgprom.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb811eb6b3e142eb248459d5361c40a3723b0bc649a615ad9d086fcf5a573df2
products:
  - Salesforce Platform
---

# DevopsPipelnStgProm

Represents a stage promotion in Lifecycle Center. Stage promotion moves one or more work items to the next stage in the pipeline.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### CompletionDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date and time when the stage promotion operation was completed.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique name for the pipeline stage promotion record.

### PipelineStageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the target pipeline stage to which the work items are promoted.

This field is a relationship field.
- **Relationship name:** PipelineStage
- **Relationship type:** masterdetail
- **Refers to:** [DevopsPipelineStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestage.html)

### RequestInfoId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the associated DevopsRequestInfo record that tracks this event.

This field is a relationship field.
- **Relationship name:** RequestInfo
- **Relationship type:** relationship
- **Refers to:** [DevopsRequestInfo](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsrequestinfo.html)

### Status

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** The current state of the promotion operation.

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

Use this object to track the execution and outcome of a stage promotion. During promotion, work item branches merge into a target stage branch and deploys the associated metadata and configuration data to the environment linked to that stage.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsPipelnStgPromChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [DevopsPipelnStgPromFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DevopsPipelnStgPromHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DevopsPipelnStgPromOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [DevopsPipelnStgPromShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

