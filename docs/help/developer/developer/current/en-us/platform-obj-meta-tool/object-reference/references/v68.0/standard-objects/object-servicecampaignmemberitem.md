---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 615c86b824f9d27a518f82031e1e24b0500686e2ee7dc3567fbb6a2c087cae00
title: ServiceCampaignMemberItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-servicecampaignmemberitem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-servicecampaignmemberitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a5e7c30fa9c5a6d19e0383bd5ba5a27e5830d950c93cafa04ecb89a1ee35d01
products:
  - Salesforce Platform
---
# ServiceCampaignMemberItem

## Version

Introduced in API version 66.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ItemName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### ItemValue

- **Type:** textarea
- **Properties:** Create, Nillable, Update

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Service Campaign Member Item.

### ServiceCampaignMemberId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** ServiceCampaignMember
- **Relationship type:** masterdetail
- **Refers to:** ServiceCampaignMember

