---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eafcd9960778e793a254e207ad674ad150bd86c6249cb0560e191db0e7490084
title: DevopsPipelineStage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopspipelinestage.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50145868544a80cd68ece3e116cfcc1fb634e0639eeccdb9aaa3a20a829f1b57
products:
  - Salesforce Platform
---

# DevopsPipelineStage

Represents a connection between a pipeline, an environment, and the source control branch used for that stage. The collection of all pipeline stages in a project make up the Lifecycle Center pipeline.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevOpsEnvironmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the associated pipeline stage where these stage operations happen. Currently all environments are Salesforce orgs.

This field is a relationship field.
- **Relationship name:** DevOpsEnvironment
- **Relationship type:** relationship
- **Refers to:** DevOpsEnvironment

### DevopsPipelineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent DevopsPipeline record that this stage belongs to.

This field is a relationship field.
- **Relationship name:** DevopsPipeline
- **Relationship type:** masterdetail
- **Refers to:** [DevopsPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipeline.html)

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsBundled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether work items in this stage are bundled together for promotion.

The default value is `false`.
- **Default value:** false

### LastSyncDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 66.0
- **Description:** The date and time the stage environment was last synced with the source control branch.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the pipeline stage. For example, Staging or UAT.

### NextStageId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the next stage in the release pipeline. For a production stage, this value is `NULL`.

This field is a relationship field.
- **Relationship name:** NextStage
- **Relationship type:** relationship
- **Refers to:** [DevopsPipelineStage](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinestage.html)

### ReviewRemoteReference

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A reference to a change request associated with this stage in the source control.

### SourceCodeRepositoryBranchId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the specific branch in the source control that corresponds to this pipeline stage.

This field is a relationship field.
- **Relationship name:** SourceCodeRepositoryBranch
- **Relationship type:** relationship
- **Refers to:** [SourceCodeRepositoryBranch](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepositorybranch.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsPipelineStageFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DevopsPipelineStageHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

