---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff6c49ac99e5bde74ee707dff711df939042850e9da216a6c387ea0c59b57905
title: BuyingCommitteeUrl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcommitteeurl.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteeurl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d55df0ea2c673fb3a7b57d59c0bd7ecec303809c7e55858430788ed8ea4fc1b
products:
  - Salesforce Platform
---

# BuyingCommitteeUrl

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BuyingCommitteeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommittee
- **Relationship type:** masterdetail
- **Refers to:** [BuyingCommittee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommittee.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Buying Committee URL.

### Url

- **Type:** url
- **Properties:** Create, Filter, Sort, Update

