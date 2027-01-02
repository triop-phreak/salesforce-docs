---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a346f0bf2a961ca006eae07cd366dba488757c6dcac1887d2261a1119510942f
title: SkillProfile
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-skillprofile.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skillprofile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 42206e3b39dd0eff4961e3d1b344bc474e42f327056ab24b1cb57a00441a2c03
products:
  - Salesforce Platform
---
# SkillProfile

Represents a join between Skill and Profile.

## Version

Introduced in API version 24.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `update()`, `retrieve()`

## Fields

### ProfileId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the profile.
- **Relationship name:** Profile
- **Relationship type:** relationship
- **Refers to:** [Profile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profile.html)

### SkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the skill.
- **Relationship name:** Skill
- **Relationship type:** masterdetail
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

## Usage

Use this object to assign specific skills to specific profiles.

