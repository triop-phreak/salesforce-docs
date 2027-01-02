---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5798412a5dd77c358523a04b852a683b10de27346336abc5bfed629973841129
title: DevopsTestSuite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-devopstestsuite.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestsuite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 004a586b6cda407abf8b94eac6833ee53128bb0a5f26ccda55d259f461495dea
products:
  - Salesforce Platform
---

# DevopsTestSuite

Stores and manages collections of related test definitions that can be executed together as part of a DevOps pipeline. It serves as a logical grouping mechanism for tests sourced from external test providers, enabling teams to organize, configure, and execute sets of tests within specific pipelines and environments.

## Version

Introduced in API version 67.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DefinitionInTestProvider

- **Type:** url
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores the URL or reference to the test definition in the external test provider system.

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores additional details or notes about the test definition.

### DevopsPipelineId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the DevOps pipeline associated with the test definition.
- **Relationship name:** DevopsPipeline
- **Relationship type:** relationship
- **Refers to:** [DevopsPipeline](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopspipeline.html)

### DevopsTestProviderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the external test provider that manages the test definition.
- **Relationship name:** DevopsTestProvider
- **Relationship type:** relationship
- **Refers to:** [DevopsTestProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestprovider.html)

### EnvironmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the DevOps environment in which the test definition is applicable.
- **Relationship name:** Environment
- **Relationship type:** relationship
- **Refers to:** [DevopsEnvironment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopsenvironment.html)

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Stores the identifier used by the external test provider to uniquely identify the test definition.

### IsActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Indicates whether the test definition is currently active and available for use.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Stores the name of the test definition.

### SyncLogId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** References the synchronization log associated with the test provider sync operation.
- **Relationship name:** SyncLog
- **Relationship type:** relationship
- **Refers to:** [DevopsTestProviderSyncLog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-devopstestprovidersynclog.html)

### TestProviderSpecificConfig

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Stores test-provider-specific configuration settings required for the test definition.

### UniqueKey

- **Type:** textarea
- **Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update
- **Description:** Stores a unique identifier for the test definition within the organization to prevent duplicate records.

