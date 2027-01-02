---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7ca0522dd543f52a93e89b72af130e022857a55644c52849eef2fe51e26f15c3
title: Announcements Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-announcements-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-announcements-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f79c8c7d95c46f7ef403d05a01e141b094a773e843925da28352a4263491929c
products:
  - Salesforce Platform
---

# Announcements Class

Access information about announcements and post announcements.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Usage

Use the `ConnectApi.Announcements` class to get, create, update, and delete announcements. Use an announcement to highlight information. Users can discuss, like, and post comments on announcements. Deleting the feed post deletes the announcement.

This image shows an announcement displayed in a group. Creating an announcement also creates a feed item with the announcement text.

![Announcement in the Salesforce UI](https://developer.salesforce.com/media/apex-ref/group_announcement.png)

An announcement displays in a designated location in the Salesforce UI until 11:59 p.m. on its expiration date, unless it’s deleted or replaced by another announcement.

## Announcements Methods

These methods are for `Announcements`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[deleteAnnouncement(communityId, announcementId)](#deleteannouncementcommunityid-announcementid)**  


    Delete an announcement.

-   **[getAnnouncement(communityId, announcementId)](#getannouncementcommunityid-announcementid)**  


    Get an announcement.

-   **[getAnnouncements(communityId, parentId)](#getannouncementscommunityid-parentid)**  


    Get the first page of announcements.

-   **[getAnnouncements(communityId, parentId, pageParam, pageSize)](#getannouncementscommunityid-parentid-pageparam-pagesize)**  


    Get a page of announcements.

-   **[postAnnouncement(communityId, announcement)](#postannouncementcommunityid-announcement)**  


    Post an announcement.

-   **[updateAnnouncement(communityId, announcementId, expirationDate)](#updateannouncementcommunityid-announcementid-expirationdate)**  


    Update the expiration date of an announcement.


### `deleteAnnouncement(communityId, announcementId)`

Delete an announcement.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static void deleteAnnouncement(String communityId, String announcementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _announcementId_

    - : Type: String

      An announcement ID, which has a prefix of 0BT.

#### Return Value

Type: Void

#### Usage

To get a list of announcements in a group, call [`getAnnouncements(communityId, parentId)`](#getannouncementscommunityid-parentid) or [`getAnnouncements(communityId, parentId, pageParam, pageSize)`](#getannouncementscommunityid-parentid-pageparam-pagesize).

To post an announcement to a group, call [`postAnnouncement(communityId, announcement)`](#postannouncementcommunityid-announcement) .

### `getAnnouncement(communityId, announcementId)`

Get an announcement.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Announcement getAnnouncement(String communityId, String announcementId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _announcementId_

    - : Type: String

      An announcement ID, which has a prefix of 0BT.

#### Return Value

Type: [`ConnectApi.Announcement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-announcement.md)

#### Usage

To get a list of announcements in a group, call [`getAnnouncements(communityId, parentId)`](#getannouncementscommunityid-parentid) or [`getAnnouncements(communityId, parentId, pageParam, pageSize)`](#getannouncementscommunityid-parentid-pageparam-pagesize).

To post an announcement to a group, call [`postAnnouncement(communityId, announcement)`](#postannouncementcommunityid-announcement) .

### `getAnnouncements(communityId, parentId)`

Get the first page of announcements.

#### API Version

36.0

#### Available to Guest Users

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.AnnouncementPage getAnnouncements(String communityId, String parentId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _parentId_

    - : Type: String

      ID of the parent entity for the announcement, that is, a group ID when the announcement appears in a group.

#### Return Value

Type: [`ConnectApi.AnnouncementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-announcementpage.md#connectapiannouncementpage)

### `getAnnouncements(communityId, parentId, pageParam, pageSize)`

Get a page of announcements.

#### API Version

36.0

#### Available to Guest Users

38.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.AnnouncementPage getAnnouncements(String communityId, String parentId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _parentId_

    - : Type: String

      ID of the parent entity for the announcement, that is, a group ID when the announcement appears in a group.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of announcements per page.

#### Return Value

Type: [`ConnectApi.AnnouncementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-announcementpage.md#connectapiannouncementpage)

### `postAnnouncement(communityId, announcement)`

Post an announcement.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Announcement postAnnouncement(String communityId, ConnectApi.AnnouncementInput announcement)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _announcement_

    - : Type: [`ConnectApi.AnnouncementInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-announcement.md#connectapiannouncementinput)

      A `ConnectApi.AnnouncementInput` object.

#### Return Value

Type: [`ConnectApi.Announcement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-announcement.md)

### `updateAnnouncement(communityId, announcementId, expirationDate)`

Update the expiration date of an announcement.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Announcement updateAnnouncement(String communityId, String announcementId, Datetime expirationDate)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _announcementId_

    - : Type: String

      An announcement ID, which has a prefix of 0BT.

- _expirationDate_

    - : Type: Datetime

      The Salesforce UI displays an announcement until 11:59 p.m. on this date unless another announcement is posted first. The Salesforce UI ignores the time value in the `expirationDate`. However, you can use the time value to create your own display logic in your own UI.

#### Return Value

Type: [`ConnectApi.Announcement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-announcement.md)

#### Usage

To get a list of announcements in a group, call [`getAnnouncements(communityId, parentId)`](#getannouncementscommunityid-parentid) or [`getAnnouncements(communityId, parentId, pageParam, pageSize)`](#getannouncementscommunityid-parentid-pageparam-pagesize).

To post an announcement to a group, call [`postAnnouncement(communityId, announcement)`](#postannouncementcommunityid-announcement) .

