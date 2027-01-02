---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36db41ef2df9ba0a1280478ce5179002b1772255b75f20da2e2ef4fa5106abce
title: BuyerGroupMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyergroupmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyergroupmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 257076acd1a564c3347ead0ee90a38ab9404156c5618a43b66a2643c9e5f77ab
products:
  - Salesforce Platform
---

# BuyerGroupMember

Represents a member of a buyer group.

## Version

Introduced in API version 46.0.

## Supported Calls

`create()`, `delete()`, `describeLayout`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The BuyerGroupMember object is available only if the Commerce Buyer and Entitlements Integrator permission is granted.

## Fields

### BuyerGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the buyer group to which the member belongs.

`BuyerGroupId` is a relationship field.
- **Relationship name:** BuyerGroup
- **Relationship type:** relationship
- **Refers to:** [BuyerGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyergroup.html)

### BuyerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the account or guest buyer profile.

`BuyerId` is a polymorphic relationship field.
- **Relationship name:** Buyer
- **Relationship type:** polymorphic
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html), [GuestBuyerProfile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-guestbuyerprofile.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the buyer group member.

