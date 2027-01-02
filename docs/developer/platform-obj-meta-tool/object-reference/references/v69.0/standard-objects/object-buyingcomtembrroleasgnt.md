---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b0596d0b195f8559863cc647beb0b979f0fad50d293663a76c5a8f239cac563
title: BuyingComteMbrRoleAsgnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcomtembrroleasgnt.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcomtembrroleasgnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15c7a1fde332c2696d5a8bd57740be6bbacb202b4f68d81c91817fda6483962d
products:
  - Salesforce Platform
---

# BuyingComteMbrRoleAsgnt

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### BuyingCommitteeMemberId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommitteeMember
- **Relationship type:** masterdetail
- **Refers to:** [BuyingCommitteeMember](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteemember.html)

### BuyingCommitteeRoleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommitteeRole
- **Relationship type:** relationship
- **Refers to:** [BuyingCommitteeRole](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteerole.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Buying Committee Member Role Assignment.

