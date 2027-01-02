---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d3f4207914f60943bfb463efb97fe1dba6704c72736faa978a77e26ba5468b8
title: DelegatedAccount
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-delegatedaccount.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-delegatedaccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8d1107ccd3caf6e9f6ff95a2a5da7f640ec53b34f27d1537dfc5934510d06807
products:
  - Salesforce Platform
---
# DelegatedAccount

Represents the external managed account.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- You must have a Partner or Customer Community Plus license. You can't edit the visibility of DelegatedAccount metadata on user profiles.

## Fields

### AccessBuyFor

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 50.0
- **Description:** The access that an admin authorizes for an external user to buy for other accounts. A B2B Commerce license is required to use AccessBuyFor.

### AccessManageUsers

- **Type:** boolean
- **Properties:** Create, Filter, Update
- **Introduced:** API version 50.0
- **Description:** The access that an admin authorizes for an external user to manage external users on other accounts. This includes managing permission sets, membership, passwords, and activation. Delegated External User Administrator permission is required to use AccessManageUsers.

### ManagedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the managing user.

This is a relationship field.
- **Relationship name:** ManagedBy
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the external managed account.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 50.0
- **Description:** The ID of the managing users account.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### TargetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the account being managed.

This is a relationship field.
- **Relationship name:** Target
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [DelegatedAccountHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [DelegatedAccountFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

