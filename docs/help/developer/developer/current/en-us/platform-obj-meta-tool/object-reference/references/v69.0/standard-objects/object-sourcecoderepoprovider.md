---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b61b3930ab5684f98bc736bd065f5613627809f99a0e981d8a86946678b82249
title: SourceCodeRepoProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sourcecoderepoprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sourcecoderepoprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ac0cf23e6f3272d8d0eb1924596f6c0d49acbe1637867a871bef8f68c0a848d
products:
  - Salesforce Platform
---
# SourceCodeRepoProvider

Represents a supported source (version) control system like GitHub or Bitbucket.

## Version

Introduced in API version 65.0.

## Supported Calls

`create()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### BaseUrl

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The base URL of the source control repository provider. For example, https://github.com.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The unique name for the source control repository provider.

### NamedCredential

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The name of the named credential that DevOps Center uses to connect to this source control provider.

### Provider

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The provider of this repository.

The default value is `GITHUB`.
- **Possible values:**
  - **BITBUCKET** — BITBUCKET
  - **GITHUB** — GITHUB (default)
- **Default value:** GITHUB

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SourceCodeRepoProviderChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [SourceCodeRepoProviderFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [SourceCodeRepoProviderHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [SourceCodeRepoProviderOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SourceCodeRepoProviderShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

