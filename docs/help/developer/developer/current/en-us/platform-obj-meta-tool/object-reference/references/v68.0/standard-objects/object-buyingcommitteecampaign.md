---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 147312a95ec14370e1cebb4fccd29299084d284749b85e3995776cc9d30522f6
title: BuyingCommitteeCampaign
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-buyingcommitteecampaign.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteecampaign.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4928e7cb725825baf54dd558efa1e0b83aaba67e79b58b679f58c2d947462b02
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

