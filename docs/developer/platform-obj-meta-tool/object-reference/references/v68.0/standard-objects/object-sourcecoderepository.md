---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d173807ddfa7fe9701ec4be034e394876b1799c083df910b1b70aa1008e692a
title: SourceCodeRepository
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-sourcecoderepository.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepository.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1946d3e6274de44ba32a4bf97416985fa99bc671ad9532f0150115d2301cf4f
products:
  - Salesforce Platform
---
# SourceCodeRepository

Represents a specific version control repository hosted by a provider, such as GitHub, that stores the metadata and configuration data for a DevOps Center project. Multiple projects can reference the same repository.

## Version

Introduced in API version 64.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### DefaultBranch

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The name of the primary branch in the repository that contains all the changes you plan to release. In GitHub, this branch is typically called main.

### ExternalId

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### ExternalRepositoryName

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The name of the repository as it appears on the provider. For example, my-dx-project.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the repository record.

### Provider

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The provider of this repository.

The default value is `GITHUB`.
- **Possible values:**
  - **BITBUCKET** — BITBUCKET
  - **GITHUB** — GITHUB (default)
- **Default value:** GITHUB

### ProviderInfo

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 66.0
- **Description:** Additional provider-specific configuration or metadata in a JSON or text format.

### RepositoryOwner

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The username or organization name that owns the repository.

### SourceCodeRepoProviderId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the associated SourceCodeRepoProvider that handles the connection to this repository.

This field is a relationship field.
- **Relationship name:** SourceCodeRepoProvider
- **Relationship type:** relationship
- **Refers to:** [SourceCodeRepoProvider](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepoprovider.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SourceCodeRepositoryChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [SourceCodeRepositoryFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [SourceCodeRepositoryHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SourceCodeRepositoryOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SourceCodeRepositoryShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

