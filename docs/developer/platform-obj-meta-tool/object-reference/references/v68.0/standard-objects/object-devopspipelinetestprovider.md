---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc8ca9c85938db54a7cfcefeb78f5c08b3f0ebe0ed80d0c334af443b773b6750
title: DevopsPipelineTestProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-devopspipelinetestprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipelinetestprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b66c684701b3d13d9d243894990850bfb9bd4497484453b835b54243c4be7e9
products:
  - Salesforce Platform
---
# DevopsPipelineTestProvider

Establishes the association between a pipeline and an external test provider. It stores provider-specific configuration and project information required for integrating testing services into a pipeline. This object enables pipelines to connect with external testing platforms, manage provider settings, and facilitate the execution and synchronization of tests as part of the workflow.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DevopsPipelineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** References the pipeline associated with this test provider configuration.
- **Relationship name:** DevopsPipeline
- **Relationship type:** masterdetail
- **Refers to:** [DevopsPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipeline.html)

### DevopsTestProviderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the external test provider linked to the pipeline.
- **Relationship name:** DevopsTestProvider
- **Relationship type:** relationship
- **Refers to:** [DevopsTestProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestprovider.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** System-generated unique identifier for the pipeline test provider record.

### TestProviderProject

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores the project name or identifier used by the external test provider for this pipeline.

### TestProviderSpecificConfig

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores provider-specific configuration settings required for integrating and managing the external test provider within the pipeline.

