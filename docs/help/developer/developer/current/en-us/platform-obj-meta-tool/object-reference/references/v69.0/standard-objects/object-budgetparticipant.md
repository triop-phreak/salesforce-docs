---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cf1de28f6cf204a6fee82917ecc8de9f3a7c2f4bb9710967624a0cfa897430f
title: BudgetParticipant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-budgetparticipant.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budgetparticipant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 642896cde7a34fe4c66242e53f48956deed644781c985f8789e3f918dc0d7b6d
products:
  - Salesforce Platform
---

# BudgetParticipant

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Fields

### BudgetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Budget
- **Relationship type:** masterdetail
- **Refers to:** [Budget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-budget.html)

### Comments

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### IsParticipantActive

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the Budget Participant.

### ParticipantId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** Participant
- **Relationship type:** polymorphic
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ParticipantRoleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** ParticipantRole
- **Relationship type:** relationship
- **Refers to:** ParticipantRole

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [BudgetParticipantHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [BudgetParticipantFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

