---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 95c4f3451fa610fa9adacfe5ae81a1bd8d5686e95f1daa5e20d1e4c324b5fcbc
title: DevopsPipeline
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-devopspipeline.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipeline.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f309b197c67655a70e20a5141613bae421e2a5e624d4bd3b65a6b473981b539
products:
  - Salesforce Platform
---
# DevopsPipeline

Represents a release pipeline in Lifecycle Center, which is the ordered path work items follow from development to production. Related DevopsPipelineStage records store the pipeline stages.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** A brief text that explains the purpose of the pipeline or the team it supports.

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the pipeline is active. When true, you can promote work items on this pipeline.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The unique name of the Lifecycle pipeline.

### PackageDirectories

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The file path to the package directories defined in the sfdx-project.json file.

### SourceCodeRepositoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Identifies the source control repository associated with this pipeline.

This field is a relationship field.
- **Relationship name:** SourceCodeRepository
- **Relationship type:** relationship
- **Refers to:** [SourceCodeRepository](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepository.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsPipelineFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DevopsPipelineHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DevopsPipelineShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

