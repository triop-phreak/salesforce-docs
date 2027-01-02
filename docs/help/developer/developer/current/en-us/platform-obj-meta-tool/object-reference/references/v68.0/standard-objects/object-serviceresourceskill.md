---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bace733938c2aa1cc70f12b9a14483b082d78b342b3a9e51240349f2235ae5e
title: ServiceResourceSkill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-serviceresourceskill.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresourceskill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e72c2fde61337bbabeef85016f3b69a67f209924f22219b70bc1515215ada5ae
products:
  - Salesforce Platform
---
# ServiceResourceSkill

Represents a skill that a service resource possesses in Field Service and Lightning Scheduler.

## Version

Introduced in API version 38.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

## Fields

### EffectiveEndDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The date when the skill expires. For example, if a service resource needs to be re-certified after six months, the end date would be the date their certification expires.

### EffectiveStartDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** The date when the service resource gains the skill. For example, if the skill represents a certification, the start date would be the date of certification.

### ServiceResourceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The service resource who possesses the skill.

This is a relationship field.
- **Relationship name:** ServiceResource
- **Relationship type:** masterdetail
- **Refers to:** [ServiceResource](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-serviceresource.html)

### SkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The skill the service resource possesses.

This is a relationship field.
- **Relationship name:** Skill
- **Relationship type:** relationship
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

### SkillLevel

- **Type:** double
- **Properties:** Create, Defaulted on create, Filter, Nillable, Sort, Update
- **Description:** The service resource’s skill level. Skill level can range from zero to 99.99.

### SkillNumber

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** An auto-generated number identifying the resource skill assignment.

## Usage

You can assign skills to all service resources in your org to indicate their certifications and areas of expertise, and specify each resource’s skill level from 0 to 99.99. For example, you can assign Maria the “Welding” skill, level 50.

If you intend to use the skills feature, determine which skills you want to track and how skill level should be determined. For example, you may want the skill level to reflect years of experience, certification levels, or license classes.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ServiceResourceSkillChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 54.0.

- [ServiceResourceSkillFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [ServiceResourceSkillHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

