---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a982f5e76f03bbfd2ada17c304d457323dedfba0ad99ef48126a4bc300b341df
title: UserPrioritizedRecord
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-userprioritizedrecord.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-userprioritizedrecord.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b45a748a16a6c479bdfa32c32c8b56f65795a132623ef3fc698ff5c90edf24f6
products:
  - Salesforce Platform
---
# UserPrioritizedRecord

Represents records that Pipeline Inspection, Account Intelligence, Contact Intelligence, and Lead Intelligence users flag as important for tracking in pipeline and intelligence views and filters.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules
- To use UserPrioritizedRecord in Pipeline Inspection and the Account Intelligence, Contact Intelligence, and Lead Intelligence views, enable the Pipeline Inspection user permission and the Pipeline Inspection setting.

## Fields

### TargetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the target object that is marked as important. Supported objects include:

- Account
- Contact
- Lead
- Opportunity

This field is a polymorphic relationship field.
- **Relationship name:** Target
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html), FtestMain, [Lead](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lead.html), [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

### TargetKeyPrefix

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The key prefix of the target object that is marked as important.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [UserPrioritizedRecordOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [UserPrioritizedRecordShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

