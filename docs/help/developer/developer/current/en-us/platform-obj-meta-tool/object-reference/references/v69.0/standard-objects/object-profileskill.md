---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6e04bcf60da44d44ce9baf4eec2223153257556c6ade9f33b85c541a92989a85
title: ProfileSkill
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-profileskill.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskill.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a22b8f30f5b666fa8ce8c752f4bd954d33ad4c18af70a1ccab7199f5744669f0
products:
  - Salesforce Platform
---

# ProfileSkill

Represents a profile skill, which describes a user’s professional knowledge. This is a global record for the organization, and users are associated through the ProfileSkillUser object.

**note:** For information about Live Agent skills, see the [Skill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-skill.md) topic.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the profile skill.

### LastReferencedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when the current user last viewed a record related to this profile skill.

### LastViewedDate

- **Type:** dateTime
- **Properties:** Filter, Nillable, Sort
- **Description:** The timestamp indicating when the current user last viewed this profile skill.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the profile skill.

### OwnerId

- **Type:** reference
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Description:** The owner of the profile skill.

This is a polymorphic relationship field.
- **Relationship name:** Owner
- **Relationship type:** relationship
- **Refers to:** Group, User

### UserCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of users with the profile skill.

## Usage

Use the ProfileSkill object to look up the attributes of a skill that can be assigned to a user. This is a global object and is not owned by any specific user.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProfileSkillFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 34.0.

- [ProfileSkillHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ProfileSkillOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ProfileSkillShare](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskillshare.md)

