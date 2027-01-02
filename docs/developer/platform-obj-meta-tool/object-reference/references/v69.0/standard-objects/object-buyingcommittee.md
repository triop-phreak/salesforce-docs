---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1c0a8b59e86394c5e6b8574c1283abfed737e136da87ee77886c55c409040aa
title: BuyingCommittee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-buyingcommittee.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommittee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a895d358a1022da34c392c2abacb7c3e5dcd5ba4d05ef5fea3ebb84d66b472c3
products:
  - Salesforce Platform
---

# BuyingCommittee

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Account
- **Relationship type:** masterdetail
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### AiSummary

- **Type:** textarea
- **Properties:** Nillable

### BuyingCommitteeTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** BuyingCommitteeTemplate
- **Relationship type:** relationship
- **Refers to:** [BuyingCommitteeTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-buyingcommitteetemplate.html)

### CompletenessDegree

- **Type:** double
- **Properties:** Filter, Nillable, Sort

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### EngagementMomentum

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### LifecycleStatus

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

### MemberTotal

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Buying Committee.

### Sentiment

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### WeightedEngagementScore

- **Type:** double
- **Properties:** Filter, Nillable, Sort

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BuyingCommitteeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BuyingCommitteeFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

