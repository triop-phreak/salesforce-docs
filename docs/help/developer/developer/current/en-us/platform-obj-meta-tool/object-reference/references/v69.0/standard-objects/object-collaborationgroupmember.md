---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8fe393e17d7f8490a40fd239d93d224f377a7a25b86634ef2ff0b15d0d82f1f3
title: CollaborationGroupMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-collaborationgroupmember.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationgroupmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e490250548bf53ef23dd224099d49d55440dad08b4e57a8380736e8e95725c89
products:
  - Salesforce Platform
---

# CollaborationGroupMember

Represents a member of a Chatter group.

## Version

Introduced in API version 19.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `describeLayout()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### CollaborationGroupId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the associated CollaborationGroup.

This is a relationship field.
- **Relationship name:** CollaborationGroup
- **Relationship type:** relationship
- **Refers to:** [CollaborationGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationgroup.html)

### CollaborationRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 24.0
- **Description:** The role of a group member. Group owners and managers can change roles for members of their groups.
- **Possible values:**
  - **Standard** — Standard — Indicates that a user is a group member. Members can post and comment in the group.
  - **Admin** — Admin — Indicates that a user is a group manager. Managers can post and comment, change member roles, edit group settings, add and remove members, delete posts and comments, and edit the group information field.

  **note:** To change the group owner, use the `OwnerId` field on the CollaborationGroup object.

### IsActivityShared

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 37.0
- **Default value:** false

### LastFeedAccessDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 31.0
- **Description:** Date and time when a group member last accessed the group’s feed. The value is only updated when a member explicitly consumes the group’s feed, not when the member sees group posts in other feeds, like the profile feed.

### MemberId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the group member.

This is a relationship field.
- **Relationship name:** Member
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### NetworkId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 37.0
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### NotificationFrequency

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 20.0
- **Description:** Required. The frequency at which Salesforce sends Chatter group email digests to this member. Can only be set by the member or users with the “Modify All Data” permission. The default value is specified by the member in their Chatter email settings. In communities, the `Email on every post` option is disabled once more than 10,000 members choose this setting for the group. All members who had this option selected are automatically switched to `Daily digests`.
- **Possible values:**
  - **D** — D — Daily
  - **W** — W — Weekly
  - **N** — N — Never
  - **P** — P — On every post

## Usage

Use this object to view, create, and delete Chatter group members. You must be a group owner or manager to create members for private Chatter groups.

