---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6552889ab3cc5d5fbaf2ebc5d8babe3e9f2edacec04d586c5455b575b7a34a21
title: AccountPlanObjective
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-accountplanobjective.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplanobjective.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8beef3600840e6e9dc0a1cd728321633fe15eede0ad443f9e0b110a176a181f0
products:
  - Salesforce Platform
---

# AccountPlanObjective

Represents strategic objectives or initiatives pursued by a relationship team with a customer to enhance customer engagement and satisfaction.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available if sales account plans are turned on.

## Fields

### AccountPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The account plan associated with the objective.

This field is a relationship field.
- **Relationship name:** AccountPlan
- **Relationship type:** masterdetail
- **Refers to:** [AccountPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-accountplan.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** The description of the account plan objective.

### EndDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The end date of the account plan objective.

### IsObjMeasRelaAutolnkEnab

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 68.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the account plan objective.

### ObjectiveOwnerId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The owner user associated with the objective.

This field is a relationship field.
- **Relationship name:** ObjectiveOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### StartDate

- **Type:** date
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The start date of the account plan objective.

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Specifies the status of the account plan objective.
- **Possible values:**
  - **Closed** — Closed
  - **In Progress** — In Progress
  - **New** — New

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [AccountPlanObjectiveChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md)

- [AccountPlanObjectiveHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [AccountPlanObjectiveOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [AccountPlanObjectiveShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

