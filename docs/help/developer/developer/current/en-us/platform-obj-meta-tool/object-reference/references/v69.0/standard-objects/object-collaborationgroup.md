---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51481b718f11791a195ae81405ec8b407535883c8b14286dd7824240405557fb
title: CollaborationGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-collaborationgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0102d7e3d4e172c39c4a2f591400dcbe82da0decc7a9833d78e098e8392c5299
products:
  - Salesforce Platform
---

# CollaborationGroup

Represents a Chatter group.

## Version

Introduced in API version 19.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`, `search()`, `update()`, `upsert()`

## Special Access Rules
- The visibility of information in groups depends on the type of group and the user’s permissions.

- **Members**: Any user with the Create and Own New Chatter Groups permission can create public, private, and unlisted groups, including in any Experience Cloud sites they belong to.
- **Owners and managers**: Users can modify group details for any group they own or manage. Owners can also delete groups they own.
- **Nonmembers**: These user permissions allow group access regardless of group membership.
  - View All Data—Allows users to view all public and private groups across their org and its Experience Cloud sites. Users with this permission can’t view unlisted group information, unless they have the Modify Unlisted Groups permission as well.
  - Modify All Data—Allows users to view, modify, and delete all public and private groups across their org and its Experience Cloud sites. Users with this permission can’t view or modify unlisted group information, unless they have the Manage Unlisted Groups permission as well.
  - Create and Set Up Experiences—Allows users to view, modify, and delete all public and private groups in Experience Cloud sites.
  - Manage Unlisted Groups—Allows users to search for, access, and modify any unlisted group in an org and its Experience Cloud sites.
  - Data Export—Allows users to export any data from Salesforce, including private and unlisted group data from an org and its Experience Cloud sites.
- **Apex and Visualforce**: Apex code runs in system mode, which means that the permissions of the current user aren’t taken into account.
  - Visualforce pages that display groups might expose unlisted or private group data to users who aren’t members.
  - Because system mode disregards the user’s permissions, all users who are accessing a Visualforce page that’s showing a group can act as an owner of that group.
  - AppExchange apps that are written in Apex and that access all groups will expose unlisted groups to users who aren’t members.

To limit and manage access to the unlisted and private groups in your org:

- Explicitly filter out unlisted and private group information from SOQL queries in all Apex code.
- Use permission sets, profile-level permissions, and sharing checks in your code to further limit group access.
- Use Apex triggers on the CollaborationGroup object to monitor and manage the creation of groups. In Setup, enter `Group Triggers` in the `Quick Find` box, then select **Group Triggers** to add triggers.

## Fields

### AnnouncementId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 30.0
- **Description:** Contains the ID of the Announcement last associated with the group.

This is a relationship field.
- **Relationship name:** Announcement
- **Relationship type:** relationship
- **Refers to:** [Announcement](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-announcement.html)

### BannerPhotoId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 35.0
- **Relationship name:** BannerPhoto
- **Relationship type:** relationship
- **Refers to:** Photo

### BannerPhotoUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 35.0
- **Description:** The URL for the group's banner photo.

The URL is updated every time a photo is uploaded and reflects the most recent photo. If a newer photo has been uploaded, the URL returned for an older photo is not guaranteed to return a photo. Query this field for the URL of the most recent photo.

### CanHaveGuests

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 23.0
- **Description:** If set to `true`, indicates that a group allows customers. Chatter customers are people outside your company's email domains. Customers can see only the groups they're invited to. They can interact only with members of those groups. Customers can’t see any Salesforce information.

This field is available starting in API version 23.0, but groups that allow customers are accessible from earlier API versions. However, when accessed from earlier API versions, groups that allow customers aren't distinguishable from private groups. We strongly recommend that you upgrade to the latest API version. If you must use an earlier version, name groups that allow customers to indicate that they include customers.
- **Default value:** false

### CollaborationType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of Chatter group. Available values are:
- **Possible values:**
  - **Public** — Public — Anyone can see and post updates. Anyone can join a public group.
  - **Private** — Private — Only members can see the group feed and post updates. Non-members can only see the group name and a few other details in list views, search, and on the group page. The group's owner or managers must add members who request to join the group.
  - **Unlisted** — Unlisted — Only members and users with the Manage Unlisted Groups permission can see the group and post updates. Other users can’t access the group or see it in lists, search, and feeds.

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Description of the group.

### FullPhotoUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 20.0
- **Description:** The URL for the group's profile photo.

The URL is updated every time a photo is uploaded and reflects the most recent photo. If a newer photo has been uploaded, the URL returned for an older photo is not guaranteed to return a photo. Query this field for the URL of the most recent photo.

### GroupEmail

- **Type:** email
- **Properties:** Nillable, Sort
- **Introduced:** API version 29.0
- **Description:** The email address for posting to the group. For private groups, only visible to members and users with Modify All Data or View All Data permissions.

### HasPrivateFieldsAccess

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Introduced:** API version 22.0
- **Description:** If set to `true`, indicates that a user can see the `InformationBody` and `InformationTitle` fields in a private group. This field is set to `true` for members of a private group and users with Modify All Data or View All Data permissions.
- **Default value:** false

### InformationBody

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 22.0
- **Description:** The text of the Information section. For private groups, only visible to members and users with Modify All Data or View All Data permissions.

### InformationTitle

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 22.0
- **Description:** The title of the Information section. For private groups, only visible to members and users with Modify All Data or View All Data permissions.

### IsActivityGroup

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 37.0
- **Default value:** false

### IsArchived

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 28.0
- **Description:** Indicates whether the group is archived (`true`) or not (`false`).
- **Default value:** false

### IsAutoArchiveDisabled

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 29.0
- **Description:** Indicates whether automatic archiving is disabled for the group (`true`) or not (`false`).
- **Default value:** false

### IsBroadcast

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 36.0
- **Description:** Indicates whether the group is a broadcast group (`true`) or not (`false`).
- **Default value:** false

### LastFeedModifiedDate

- **Type:** datetime
- **Properties:** Filter, Sort
- **Introduced:** API version 21.0
- **Description:** The date of the last post or comment on the group.

### MediumPhotoUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 37.0
- **Description:** The URL for the larger, cropped photo size.

### MemberCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 20.0
- **Description:** The number of members in the group.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the group. Group names must be unique across public and private groups. Unlisted groups don’t require unique names.

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Introduced:** API version 26.0
- **Description:** ID of the Experience Cloud site that this group is part of. This field is available only if digital experiences is enabled in your org.

You can only add a `NetworkId` when creating a group. You can’t change or add a `NetworkId` for an existing group.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

### ProfilePhotoId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 20.0
- **Relationship name:** ProfilePhoto
- **Relationship type:** relationship
- **Refers to:** Photo

### SmallPhotoUrl

- **Type:** url
- **Properties:** Filter, Nillable, Sort
- **Introduced:** API version 20.0
- **Description:** The URL for a thumbnail of the group's profile photo.

The URL is updated every time a photo is uploaded and reflects the most recent photo. If a newer photo has been uploaded, the URL returned for an older photo is not guaranteed to return a photo. Query this field for the URL of the most recent photo.

## Usage

Use this object to create, edit, or delete groups in an org or Experience Cloud site. Deleting a group permanently deletes all posts and comments to the group. It also deletes all files and links posted to the group and removes the files from other locations where they were shared.

As a Chatter group member, you can post to the group using the CollaborationGroupFeed object. As a Chatter group owner or manager, you can add or remove group members using the CollaborationGroupMember object, post announcements to the group using the Announcement object, and accept or decline requests to join private groups using the CollaborationGroupMemberRequest object. Additionally, the group owner, manager, or your Salesforce system administrator can invite people to join the group using the [CollaborationInvitation](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-collaborationinvitation.md) object.

The Salesforce system administrator doesn’t need to be a member of the group in order to send invitations using the API.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CollaborationGroupFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

