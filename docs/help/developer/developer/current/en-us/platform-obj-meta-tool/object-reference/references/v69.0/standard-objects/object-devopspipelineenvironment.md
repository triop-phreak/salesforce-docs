---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89fea7cf254da797490b770fe7bbdb553e1b9766ca79e7eea6a39abbd69ebc6a
title: DevopsPipelineEnvironment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopspipelineenvironment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelineenvironment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 038091b90c25d243c253e2c05f554103b08a594fc3995ea6f6c5649e99faa2d7
products:
  - Salesforce Platform
---

# DevopsPipelineEnvironment

Represents the association between a DevopsPipeline and DevopsEnvironment objects. This object defines which orgs are part of the release pipeline.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsEnvironmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the DevopsEnvironment record associated with the pipeline.

This field is a relationship field.
- **Relationship name:** DevopsEnvironment
- **Relationship type:** relationship
- **Refers to:** [DevopsEnvironment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvironment.html)

### DevopsPipelineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the parent DevopsPipeline record that this environment belongs to.

This field is a relationship field.
- **Relationship name:** DevopsPipeline
- **Relationship type:** masterdetail
- **Refers to:** [DevopsPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipeline.html)

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the environment is active for the specified pipeline.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** A unique, auto-generated name for the pipeline environment association record.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DevopsPipelineEnvironmentFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [DevopsPipelineEnvironmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

