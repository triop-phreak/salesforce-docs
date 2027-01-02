---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3de572c6043de841a7100c12636e8275c88fa53bfa7fbc70995b03fb2b676a20
title: BuyingComteTmplContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcomtetmplcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcomtetmplcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6739c62f6965facb94eac5f8020dd8b4849f6457c4405f2da9c55923dc070927
products:
  - Salesforce Platform
---

# BuyingComteTmplContent

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionMethod

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort

### BuyingCommitteeTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommitteeTemplate
- **Relationship type:** masterdetail
- **Refers to:** [BuyingCommitteeTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteetemplate.html)

### ManagedContentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ManagedContent
- **Relationship type:** relationship
- **Refers to:** [ManagedContent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-managedcontent.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Buying Committee Template Content.

