---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 184cd2cb1aad0da3108b084391d23b368573a116f26337fa2340288a0e6a9f4a
title: BuyingCommitteeMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-buyingcommitteemember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteemember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3334ae11697bc797257a40f448ef0bcab8d1ff5bd2993fb271f87d618a1292da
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

