---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6bbb6cce9fb7fa5f6f76d4e42eb6c3fb05669d1202c3164ce4ed2bc114c69f13
title: BuyingComteTmplContent
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-buyingcomtetmplcontent.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcomtetmplcontent.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1e9485db42d65a6fbd59c48757e86c5d7775ccc5b2aff0c72e18b4f0643537e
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

