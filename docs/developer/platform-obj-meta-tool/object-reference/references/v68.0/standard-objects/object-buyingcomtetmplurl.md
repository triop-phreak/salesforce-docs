---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0cfacf508aa84f082e04c8372d06a3c9284e6b2c6a3c61ca045f5a90a25dd68a
title: BuyingComteTmplUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-buyingcomtetmplurl.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcomtetmplurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b6dfdfcc4b1b2f0aa55285dad68689de67b3709c792dce06e8fbc8588c4500ec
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

