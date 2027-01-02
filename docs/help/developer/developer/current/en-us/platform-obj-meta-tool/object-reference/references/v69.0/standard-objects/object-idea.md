---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5d30196d08194918295a171f5aa6b5693bdb7fc03f06a9e53a25c91eeab4f0c0
title: Idea
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-idea.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-idea.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ccd2885d0c046ebb45709164b5cc01a08666c922fa76dace42b3562086774f92
products:
  - Salesforce Platform
---
# Idea

Represents an idea on which users are allowed to comment and vote, for example, a suggestion for an enhancement to an existing product or process.

**note:** If you are importing Idea data and need to set the value for an audit field, such as `CreatedDate`, contact Salesforce. Audit fields are automatically updated during API operations unless you request to set these fields yourself..

## Version

Introduced in API version 12.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`, `recordTypeMappings`

## Fields

### Attachment

- **Type:** base64
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 28.0

### AttachmentBody

- **Type:** base64
- **Properties:** Create, Update
- **Introduced:** API version 28.0
- **Description:** File data for the attachment.

### AttachmentContentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Type of the attachment.

### AttachmentFileFieldData

- **Type:** id
- **Properties:** Nillable

### AttachmentLength

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** Size of the attachment in bytes.

### AttachmentName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Name of the attachment.

### Body

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** Description of the Idea.

### Categories

- **Type:** multipicklist
- **Properties:** Create, Filter, Nillable, Update
- **Introduced:** API version 14.0
- **Description:** Customizable multi-select picklist used to organize Ideas into logical groupings.

  **note:** This field is only available if your organization has the `Categories` field enabled. This field is enabled by default in organizations created after API version 14 was released. If the `Categories` field is enabled, API versions 13 and earlier do not have access to either the `Categories` or `Category` fields.

### Category

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Customizable picklist of values used to organize Ideas into logical groupings.

  **note:** This field is not available if your organization has the multi-select `Categories` field enabled.

### CommunityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Introduced:** API version 13.0
- **Description:** The zone ID associated with the idea. Once you create an idea, you can’t change the zone ID associated with that idea.

This is a relationship field.
- **Relationship name:** Community
- **Relationship type:** masterdetail
- **Refers to:** Community

  **note:** API version 12 does not support zone ID. If you create an idea in version 12, your idea is automatically posted to the oldest zone that you have permission to access.

### CreatorFullPhotoUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** URL of the user’s profile photo.

### CreatorName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** Name of the user who posted the idea or commented on the idea.

### CreatorSmallPhotoUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 28.0
- **Description:** URL of the user’s thumbnail photo.

### IdeaThemeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 26.0
- **Description:** Identifies the idea theme associated with the idea.
- **Relationship name:** IdeaTheme
- **Relationship type:** relationship
- **Refers to:** [IdeaTheme](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ideatheme.html)

### IsHtml

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 14.0
- **Description:** Read-only. If this value is `true`, your organization has the Ideas HTML editor enabled, and the Idea `Body` may contain HTML. If this value is `false`, the HTML editor is disabled and the Idea `Body` only contains regular text.
- **Default value:** false

### IsMerged

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 27.0
- **Description:** Read only. Indicates whether the idea has been merged with a parent idea (`true`) or not (`false`). You can’t vote for or add comments to a merged idea.
- **Default value:** false

  **note:** In API version 27, `IsMerged` replaces `IsLocked`. Existing formula fields that use `IsLocked` must be edited to use `IsMerged`.

### LastCommentDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The date and time the last comment (child IdeaComment object) was added.

### LastCommentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Read only. The ID of the last comment (child IdeaComment object).

This is a relationship field.
- **Relationship name:** LastComment
- **Relationship type:** relationship
- **Refers to:** [IdeaComment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ideacomment.html)

### NumComments

- **Type:** int
- **Properties:** Defaulted on create, Filter, Group, Nillable, Sort
- **Description:** The number of comments (child IdeaComment objects) that users have submitted for the given idea.
- **Default value:** 0

### ParentIdeaId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 14.0
- **Description:** The ID associated with this idea's parent idea. When multiple ideas are merged together, one idea becomes the parent (master) of the other ideas. The `ParentIdeaId` is automatically set when you merge ideas.

This is a relationship field.
- **Relationship name:** ParentIdea
- **Relationship type:** relationship
- **Refers to:** [Idea](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-idea.html)

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 14.0
- **Description:** Customizable picklist of values used to specify the status of an idea.

### Title

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The descriptive title of the idea.

### VoteScore

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The internal score of the Idea, used to sort Ideas on the Popular tab in the application user interface. The internal algorithm that determines the score gives older votes less weight than newer votes, simulating exponential decay. The score itself does not display in the application user interface.

  **note:** Unlike other fields of type double, you can't use a SOQL aggregate function with this field.

### VoteTotal

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** An Idea's total number of points. Each vote a user makes is worth ten points, therefore the value of this field is ten times the number of votes an idea has received.

  **note:** Unlike other fields of type double, you can't use a SOQL aggregate function with this field.

## Usage

Use this object to track ideas, which are written suggestions on which users can vote and comment.

