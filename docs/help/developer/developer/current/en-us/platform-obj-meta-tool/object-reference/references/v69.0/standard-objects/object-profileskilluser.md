---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e1ca8ed3d8312833a6db1ddc7e73464bcc4e22132567a4e365b2b66cb61089f
title: ProfileSkillUser
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-profileskilluser.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskilluser.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3560e8ef23358f0e9246c50c694f1ab678a31a5cf53c67ab68137e04488bf38d
products:
  - Salesforce Platform
---

# ProfileSkillUser

Represents a detail relationship of User. The object connects profile skills with users.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EndorsementCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of endorsements.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the skill user.

### ProfileSkillId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the ProfileSkill.

This is a relationship field.
- **Relationship name:** ProfileSkill
- **Relationship type:** masterdetail
- **Refers to:** [ProfileSkill](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskill.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the user. This field can’t be changed once it is created.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Use this object to assign specific skills to specific users. ProfileSkillUser appears on the Overview tab on the Chatter profile page. Users can only create a skill mapping for themselves, they can’t create skill mappings for others unless they are administrators with the “Modify All Data” permission. Additionally, users can only edit this object if they are the context user and are not editing the `UserId` field.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProfileSkillUserFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 34.0.

- [ProfileSkillUserHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

