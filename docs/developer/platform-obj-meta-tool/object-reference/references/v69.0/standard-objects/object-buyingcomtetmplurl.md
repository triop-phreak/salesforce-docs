---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a5da9d719162745eebb67bd664e89b9e9d90730331dadc0f7fa0ee2a702f868
title: BuyingComteTmplUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcomtetmplurl.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcomtetmplurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ce7a7fa6b02483986bd076f8b0dc1666c2ec7dcc8cce1681dc4d8b81054129e
products:
  - Salesforce Platform
---

# BuyingComteTmplUrl

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BuyingCommitteeTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommitteeTemplate
- **Relationship type:** masterdetail
- **Refers to:** [BuyingCommitteeTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteetemplate.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Buying Committee Template URL.

### Url

- **Type:** url
- **Properties:** Create, Filter, Sort, Update

