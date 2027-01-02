---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52206988de22eb7c104b5bdb7cced175d0fa02028d9fa99f9e59e0c79005fb53
title: BuyingCommitteeCampaign
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcommitteecampaign.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteecampaign.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 036da10b10f3265783141b3f8cef999d1eb6ff0365002c5917bf32e3132eae75
products:
  - Salesforce Platform
---

# BuyingCommitteeCampaign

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

### CampaignId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Campaign
- **Relationship type:** relationship
- **Refers to:** [Campaign](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-campaign.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Buying Committee Campaign.

