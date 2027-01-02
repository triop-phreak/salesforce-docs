---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2fa5354b6d9350eb67600a8ad575f03211e90f88c72398de15efb0023e23b38
title: ProfileSkillEndorsement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-profileskillendorsement.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskillendorsement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1755583bdd91138fe1583ff21eddf159ee88cb6de5d4e124d6cedc7c336d7c06
products:
  - Salesforce Platform
---

# ProfileSkillEndorsement

Represents a detail relationship of ProfileSkillUser. An endorsement of a profile skill shows approval and support of another user’s publicly declared skill.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the profile skill being endorsed.

### ProfileSkillUserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the ProfileSkillUser record that is being endorsed.

This is a relationship field.
- **Relationship name:** ProfileSkillUser
- **Relationship type:** masterdetail
- **Refers to:** [ProfileSkillUser](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-profileskilluser.html)

### UserId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The user ID of the person giving the endorsement.

This is a relationship field.
- **Relationship name:** User
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

## Usage

Use the ProfileSkillEndorsement object to query about a single endorsement given to a user about a specific skill. Users can’t endorse themselves, they can only be endorsed by others unless they are administrators with the “Modify All Data” permission.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProfileSkillEndorsementChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 62.0.

- [ProfileSkillEndorsementFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md): Introduced in API version 34.0.

- [ProfileSkillEndorsementHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

