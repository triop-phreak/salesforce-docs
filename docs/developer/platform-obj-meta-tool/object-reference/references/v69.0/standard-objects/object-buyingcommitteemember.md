---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09ce7949575b0185bed63cac723bccbf2a81c2bb6b70dae66733578eb8aec2bd
title: BuyingCommitteeMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcommitteemember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteemember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c80d00fd8e247e21ae0625018095e5e32b7623591eb7f22ab33d35b090afc177
products:
  - Salesforce Platform
---

# BuyingCommitteeMember

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AdditionMethod

- **Type:** picklist
- **Properties:** Defaulted on create, Filter, Group, Restricted picklist, Sort

### AiInsight

- **Type:** textarea
- **Properties:** Nillable

### BuyingCommitteeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** BuyingCommittee
- **Relationship type:** masterdetail
- **Refers to:** [BuyingCommittee](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommittee.html)

### ConfidenceScore

- **Type:** double
- **Properties:** Filter, Nillable, Sort

### EngagementMomentum

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Buying Committee Member.

### RawEngagementScore

- **Type:** double
- **Properties:** Filter, Nillable, Sort

### ReferenceMemberId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** ReferenceMember
- **Relationship type:** relationship
- **Refers to:** [Contact](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contact.html)

### Sentiment

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### WeightedEngagementScore

- **Type:** double
- **Properties:** Filter, Nillable, Sort

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BuyingCommitteeMemberHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BuyingCommitteeMemberFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

