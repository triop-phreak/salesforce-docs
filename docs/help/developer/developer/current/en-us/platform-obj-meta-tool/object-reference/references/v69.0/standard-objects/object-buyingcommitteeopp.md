---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a76974f86d7e61fd071fb82a30359456773d0b40925639d465b742e685610281
title: BuyingCommitteeOpp
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcommitteeopp.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteeopp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f72c7ec6b39ebf4f6ddadd740efe1785e62267d46421c86797a2d80589325c3
products:
  - Salesforce Platform
---

# BuyingCommitteeOpp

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
- **Description:** The name of the Buying Committee Opportunity.

### OpportunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Opportunity
- **Relationship type:** relationship
- **Refers to:** [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html)

