---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9d16df024ccd51ea98c5ccf1e023229c74462886d2158ce081bb9c7c6fc6ac7
title: Announcement
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-announcement.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-announcement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e7db0313bffe9aa08c22188565b7da2068b69557054061285cf7f7a4f98b4b4
products:
  - Salesforce Platform
---

# Announcement

Represents a Chatter group announcement.

## Version

Introduced in API version 30.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### ExpirationDate

- **Type:** datetime
- **Properties:** Create, Filter, Sort, Update
- **Description:** Required. The date on which the announcement expires. Announcements display on the group UI until 11:59 p.m. local time on the selected date.

### FeedItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. The ID of the FeedItem that contains the content of the announcement. Announcements are stored as text posts.

This is a relationship field.
- **Relationship name:** FeedItem
- **Relationship type:** relationship
- **Refers to:** [FeedItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-feeditem.html)

### IsArchived

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 36.0
- **Default value:** false

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the parent CollaborationGroup that the announcement belongs to. An announcement can belong only to a single Chatter group.

This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [CollaborationGroup](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationgroup.html)

### SendEmails

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 35.0
- **Description:** Set to `true` to email all group members when an announcement is posted to the group. The default is `false`. This requires the user to have the “Send announcement on email” permission.
- **Default value:** false

  **note:** This field is currently available to select customers through a pilot program. To be nominated to join this pilot program, contact Salesforce. Additional terms and conditions may apply to participate in the pilot program. Please note that pilot programs are subject to change, and as such, we cannot guarantee acceptance into this pilot program or a particular time frame in which this feature can be enabled. Any unreleased services or features referenced in this document, press releases, or public statements are not currently available and may not be delivered on time or at all. Customers who purchase our services should make their purchase decisions based upon features that are currently available.

## Usage

Group owners, managers, and users with the “Modify All Data” permission can use the Announcement object to create, edit, and delete group announcements. Creating a group announcement is a three-step process.

1. Use the FeedItem object to create a text post with the announcement’s content. Use the CollaborationGroup record you want to post the announcement to as the parent of this feed item.
2. Next, use the feed item ID and an expiration date to create the announcement record.
3. Finally, update the `AnnouncementId` field in the CollaborationGroup record with the ID of the announcement you created.

To delete the group announcement, simply delete the `AnnouncementId` value in the CollaborationGroup record. To restore a group announcement, update the `AnnouncementId` field for a group with the announcement’s ID. The expiration date for the announcement should be in the future and the feed item used to create the announcement should be parented by the same group.

