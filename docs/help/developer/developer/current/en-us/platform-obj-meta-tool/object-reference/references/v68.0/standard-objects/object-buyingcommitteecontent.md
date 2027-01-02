---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1e3bf8a4b2aa1648b98e9bb9432bf086b32902188f226d5133977dc9d99dbe6
title: BuyingCommitteeContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-buyingcommitteecontent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteecontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34ab6e96fd77bcc2392a3020e64d529446c52f8b371c6ea5b58045c404efb915
products:
  - Salesforce Platform
---
# BuyingCommitteeContent

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionMethod

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort

### BuyingCommitteeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommittee
- **Relationship type:** masterdetail
- **Refers to:** [BuyingCommittee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommittee.html)

### ManagedContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ManagedContent
- **Relationship type:** relationship
- **Refers to:** [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Buying Committee Content.

