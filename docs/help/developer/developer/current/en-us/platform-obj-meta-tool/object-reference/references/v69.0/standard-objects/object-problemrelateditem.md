---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ca4650d4b5b3b43291c45f97d3db084ad6b86cee457dafe16061ed30af5aa2e9
title: ProblemRelatedItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-problemrelateditem.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problemrelateditem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 792dfb60710321d89f0248025d5bc9b19732c0de3024349ba0a8bcd9b68c4d8c
products:
  - Salesforce Platform
---
# ProblemRelatedItem

Represents a junction object that relates a Problem to an Asset.

## Version

Introduced in API version 54.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The Asset ID that’s linked to the Problem.

This field is a relationship field.
- **Relationship name:** Asset
- **Relationship type:** relationship
- **Refers to:** [Asset](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-asset.html)

### Comment

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the problem as it relates to the item.

### ImpactLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The related item’s impact on the problem.

The default value is `High`.
- **Possible values:**
  - **High** — High (default)
  - **Low** — Low
  - **Medium** — Medium
- **Default value:** High

### ImpactType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The effect of the problem-related item on business operations.

The default value is `Business-Blocking`.
- **Possible values:**
  - **Business-Blocking** — Business-Blocking (default)
  - **Not Business-Blocking** — Not Business-Blocking
  - **Partially Business-Blocking** — Partially Business-Blocking
- **Default value:** Business-Blocking

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The auto-generated ID of the problem-related item.

### ProblemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The Problem ID that’s related to the Asset.

This field is a relationship field.
- **Relationship name:** Problem
- **Relationship type:** masterdetail
- **Refers to:** [Problem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-problem.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProblemRelatedItemChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [ProblemRelatedItemFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ProblemRelatedItemHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

