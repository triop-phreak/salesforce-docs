---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c11a188a26880da0565f0cf45dc7d85d53150f0ca9d4a0a15590c222d68bbd2
title: SkillLevelDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-skillleveldefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skillleveldefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b9aeda4794beee7f2c4562ba6a296e809a97054d9306df238b2c548facbdb76e
products:
  - Salesforce Platform
---
# SkillLevelDefinition

Represents a skill which can be acquired by completing enablement site (myTrailhead) modules.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The org must have a Workforce Engagement license and an Enablement Sites (myTrailhead) license. User must have at least one Workforce Engagement permission set assigned to them: Workforce Engagement Analyst, Workforce Engagement Planner, Workforce Engagement Agent.

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Describes the mapping.

### IsAutoApproved

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** Whether this mapping auto-approves.

The default value is 'false'.

### LearningContent

- **Type:** string
- **Properties:** Filter, Nillable
- **Description:** The titles of the Trailhead modules associated to this mapping.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The user who owns the Skill Level Definition.

This is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html), [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### SkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The skill that this mapping is for.

This is a relationship field.
- **Relationship name:** Skill
- **Relationship type:** relationship
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

### SkillLevel

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The level to assign for the skill.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SkillLevelDefinitionOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [SkillLevelDefinitionShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

