---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4aae685e2e9f79b5e7a543ac4eac568f1c2140649ee284a4555b22d711a0448e
title: SkillUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-skilluser.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skilluser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd423f06ee1950e45a95361ded91fc2931190186a8c06b08e05d5887a3079699
products:
  - Salesforce Platform
---
# SkillUser

Represents a join between Skill and User.

## Version

Introduced in API version 24.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `update()`, `query()`, `retrieve()`

## Fields

### SkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the skill.
- **Relationship name:** Skill
- **Relationship type:** masterdetail
- **Refers to:** [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the user.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Use this object to assign specific skills to specific users.

