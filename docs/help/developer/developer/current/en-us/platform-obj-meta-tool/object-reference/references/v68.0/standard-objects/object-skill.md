---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9bef386f91b4ecdab771be13f41b15995dd583e3012146325a96afeab94b672
title: Skill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-skill.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1943b614a585c9c41810efeaa0b94ec0b893fdae928909c1709e04c29f364baf
products:
  - Salesforce Platform
---
# Skill

Represents a category or group of Chat users or service resources in Field Service or Workforce Engagement.

**note:** For information about WDC skills on a user's profile, see the [ProfileSkill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskill.md) topic.

## Version

Introduced in API version 24.0.

## Supported Calls

`create()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 38.0
- **Description:** The description of the skill.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique name of the object in the API. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. In managed packages, this field prevents naming conflicts on package installations. With this field, a developer can change the object’s name in a managed package and the changes are reflected in a subscriber’s organization.

When creating large sets of data, always specify a unique `DeveloperName` for each record. If no `DeveloperName` is specified, performance slows down while Salesforce generates one for each record.

### Language

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The language of the skill.

### MasterLabel

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the skill.

### TypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 58.0
- **Description:** The skill type associated with the skill.

This field is a relationship field.
- **Relationship name:** Type
- **Relationship type:** relationship
- **Refers to:** SkillType

## Usage

- **Chat**: Use this object to assign Chat users to groups based on their abilities. The skills associated with a LiveChatButton determine which agents receive chat requests that come in through that button.
- **Field Service**: Use this object to track certifications and areas of expertise in your workforce. After you create a skill, you can:

  - Assign it to a service resource via the Skills related list on the resource’s detail page. When you assign a skill to a service resource, you can specify their skill level and the duration of the skill.
  - Add it as a required skill via the Skill Requirements related list on any work type, work order, or work order line item. When you add a required skill to a work record, you can specify the skill level.
- **Workforce Engagement**: Use this object to specify areas of expertise in your workforce. After you create a skill, you can:

  - Assign it to a service resource via the Skills related list on the resource’s detail page.
  - Add it as a required skill via the Skill Requirements related list on a job profile.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SkillChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 54.0.

