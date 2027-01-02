---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 55613852cf4a133bcc48cf492851738ca8de8446d7e31dc3420bf6b640e78c7d
title: NetworkActivityAudit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-networkactivityaudit.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-networkactivityaudit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 098aef0f00538b35a6a6a225500d9756d1419ec0adb4733e667128554f38f328
products:
  - Salesforce Platform
---
# NetworkActivityAudit

Represents an audit trail of moderation actions in Experience Cloud sites.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available only when your org has digital experiences enabled.

## Fields

### Action

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** The moderation action a member performed on a post, comment, or file in an Experience Cloud site.
- **Possible values:**
  - **Flagged as Inappropriate** — A member flagged a post, comment, or file as inappropriate.
  - **Flagged as Spam** — A member flagged a post, comment, or file as spam.
  - **Unflagged** — A member removed the flag from a post, comment, or file.
  - **RemovedFlags** — A moderator removed all flags from a post, comment, or file.
  - **DeletedFlaggedItem** — A moderator deleted a flagged post, comment, message, or file.
  - **DeletedPendingReviewItem** — A moderator deleted a post or comment with pending status.
  - **ModerationRuleFlag** — A moderation rule flagged member-generated content.
  - **ModerationRuleBlock** — A moderation rule blocked member-generated content.
  - **ModerationRuleReplace** — A moderation rule replaced member-generated content.
  - **ModerationRuleReview** — A moderation rule sent member-generated content to be reviewed and approved by a moderator.
  - **ModerationRuleFreeze** — A moderation rule froze a member because they created content too frequently within a specific time frame.
  - **ModerationRuleNotify** — A moderation rule notified moderators because a member created content too frequently within a specific time frame.

### Description

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** Notes entered by the user.

If the entity being tracked is a file, records the version number of the file when it was flagged.

### EntityCreatedById

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the user that created the entity being tracked.

### EntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the entity that is being tracked. The following entities are tracked: ChatterMessage, ContentDocument, ContentVersion, FeedComment, and FeedItem.

### EntityType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The key prefix of the entity being tracked.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the item being tracked.

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the Experience Cloud site where the moderation action was performed.

### ParentEntityId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the parent of the entity on which an action was performed.

### ParentEntityType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The key prefix of the parent of the entity being audited.

## Usage

Use this object to view an audit trail of moderation activity for your Experience Cloud sites. You must have the Modify All Data permission to access this object.

Users with Moderate Experiences Feeds, Moderate Experiences Files, or View All Data can view the audit trail using reports in the Salesforce user interface.

