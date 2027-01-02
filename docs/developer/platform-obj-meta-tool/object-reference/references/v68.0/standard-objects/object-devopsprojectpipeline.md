---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3c279ccd8d8ad52a02d6333450b1b4a85ce898fa4af7b50745981503a2b0624
title: DevopsProjectPipeline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-devopsprojectpipeline.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsprojectpipeline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8a8aaafab034ef010dfb939615e123a5bd359db707d9c7096dbfd0f83d98989
products:
  - Salesforce Platform
---
# DevopsProjectPipeline

Represents an association between a Lifecycle Center project and a release pipeline. In Lifecycle Center, each project is associated with a pipeline to define the sequence of stages work items move through, from initial development to final release. This association is typically established during the pipeline setup.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsPipelineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the associated DevopsPipeline record.

This field is a relationship field.
- **Relationship name:** DevopsPipeline
- **Relationship type:** relationship
- **Refers to:** [DevopsPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipeline.html)

### DevopsProjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent DevopsProject record.

This field is a relationship field.
- **Relationship name:** DevopsProject
- **Relationship type:** masterdetail
- **Refers to:** [DevopsProject](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsproject.html)

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique identifier for the project-pipeline association.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsProjectPipelineChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [DevopsProjectPipelineFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DevopsProjectPipelineHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DevopsProjectPipelineOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [DevopsProjectPipelineShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

