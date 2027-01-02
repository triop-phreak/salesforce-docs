---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e2c348e936a4abc1eaab7c2639a69c1a11f7099d108448a3148b6c95a42ca69
title: BuyingComteMbrRoleAsgnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-buyingcomtembrroleasgnt.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcomtembrroleasgnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f27b1541b8b75de29b62b265d415b987bb2b579bf3c8e5dcc9666972bd0bcd4c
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

