---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1fa875db3a63a2dfde88de7428da861d044df01578f4d27fb2b3bb207908d5f1
title: SkillLevelProgress
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-skilllevelprogress.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skilllevelprogress.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06fc9516eb237896d874f3625b90f93de230042fcc1dd34fba10940a3f8cfb62
products:
  - Salesforce Platform
---
# SkillLevelProgress

Represents training progress for a given user.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The org must have a Workforce Engagement license and an Enablement Sites (myTrailhead) license. User must have at least one Workforce Engagement permission set assigned to them: Workforce Engagement Analyst, Workforce Engagement Planner, Workforce Engagement Agent.

## Fields

### CompletedCount

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Number of modules that have been completed towards this Skill Mapping.

### CompletedDate

- **Type:** dateTime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date when this progress was completed.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The owner of skill level progress.

This is a relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ServiceResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The Service Resource that will be granted a service resource skill when the progress is complete.

This is a relationship field.
- **Relationship name:** ServiceResource
- **Relationship type:** relationship
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### SkillLevelDefinitionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The corresponding skill mapping for this progress.

This is a relationship field.
- **Relationship name:** SkillLevelDefinition
- **Relationship type:** relationship
- **Refers to:** [SkillLevelDefinition](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skillleveldefinition.html)

### SkillMasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The master label of the Skill associated with the associated SkillLevelDefinition.

### Status

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Represents the status of the progress.

The default value is 'S'.
- **Possible values:**
  - **A** — Approved
  - **R** — Review
  - **S** — Started

### TotalCount

- **Type:** int
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The total number of modules that need to be completed.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SkillLevelProgressOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SkillLevelProgressShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

