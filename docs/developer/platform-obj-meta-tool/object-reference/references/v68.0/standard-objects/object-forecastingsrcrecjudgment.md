---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d3272093811c90fb99cd9703b485a0b128261e5e5717482e54e04db242e53644
title: ForecastingSrcRecJudgment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingsrcrecjudgment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingsrcrecjudgment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8194a2156c10a5552ece5505053024d842e266f86dc2e7bdd39ae65e0d80c191
products:
  - Salesforce Platform
---
# ForecastingSrcRecJudgment

Represents forecast managers’ judgment of whether they consider an opportunity-related deal to be certain to close.

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### JudgmentOwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the forecast manager.

This field is a relationship field.
- **Relationship name:** JudgmentOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### JudgmentValue

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Whether the deal is likely to close (`IN`) or not (`OUT`).

### ReferenceObjectId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the opportunity-related object.

This field is a polymorphic relationship field.
- **Relationship name:** ReferenceObject
- **Relationship type:** polymorphic
- **Refers to:** FtestMain, [Opportunity](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunity.html), [OpportunitySplit](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-opportunitysplit.html)

### Territory2Id

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the territory that the judgment is on.

This field is a polymorphic relationship field.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

