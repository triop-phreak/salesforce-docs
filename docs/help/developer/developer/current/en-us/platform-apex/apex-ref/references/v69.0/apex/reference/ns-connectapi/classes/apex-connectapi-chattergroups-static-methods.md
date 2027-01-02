---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ed064b44c91c36105fca2434e89091fe2a1f09b48cca3e41a7b6f89aff89a77
title: ChatterGroups Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-chattergroups-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9804354cb8c1d4d50b2687be87e6aa6211c86fb2867230607c3c1fcaa91b33de
products:
  - Salesforce Platform
---

# ChatterGroups Class

Information about groups, such as the group’s members, photo, and the groups the specified user is a member of. Add members to a group, remove members, and change the group photo.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## ChatterGroups Methods

These methods are for `ChatterGroups`. All methods are static.

All methods in this class require Chatter and are subject to the per user, per namespace, per hour rate limit.

-   **[addMember(communityId, groupId, userId)](#addmembercommunityid-groupid-userid)**  


    Add a user to a group as a standard member.

-   **[addMemberWithRole(communityId, groupId, userId, role)](#addmemberwithrolecommunityid-groupid-userid-role)**  


    Add a user with a role to a group.

-   **[addRecord(communityId, groupId, recordId)](#addrecordcommunityid-groupid-recordid)**  


    Associate a record with a group.

-   **[createGroup(communityId, groupInput)](#creategroupcommunityid-groupinput)**  


    Create a group.

-   **[deleteBannerPhoto(communityId, groupId)](#deletebannerphotocommunityid-groupid)**  


    Delete the group banner photo.

-   **[deleteGroup(communityId, groupId)](#deletegroupcommunityid-groupid)**  


    Delete a group.

-   **[deleteMember(communityId, membershipId)](#deletemembercommunityid-membershipid)**  


    Remove a member from a group.

-   **[deletePhoto(communityId, groupId)](#deletephotocommunityid-groupid)**  


    Delete the group photo.

-   **[getAnnouncements(communityId, groupId)](#getannouncementscommunityid-groupid)**  


    Get the first page of announcements in a group.

-   **[getAnnouncements(communityId, groupId, pageParam, pageSize)](#getannouncementscommunityid-groupid-pageparam-pagesize)**  


    Get a page of announcements in a group.

-   **[getBannerPhoto(communityId, groupId)](#getbannerphotocommunityid-groupid)**  


    Get the group banner photo.

-   **[getGroup(communityId, groupId)](#getgroupcommunityid-groupid)**  


    Get information about a group.

-   **[getGroupBatch(communityId, groupIds)](#getgroupbatchcommunityid-groupids)**  


    Get information about a list of groups.

-   **[getGroupMembershipRequest(communityId, requestId)](#getgroupmembershiprequestcommunityid-requestid)**  


    Get information about a request to join a private group.

-   **[getGroupMembershipRequests(communityId, groupId)](#getgroupmembershiprequestscommunityid-groupid)**  


    Get information about every request to join a private group.

-   **[getGroupMembershipRequests(communityId, groupId, status)](#getgroupmembershiprequestscommunityid-groupid-status)**  


    Get information about every request to join a private group that has a specified status.

-   **[getGroups(communityId)](#getgroupscommunityid)**  


    Get the first page of groups.

-   **[getGroups(communityId, pageParam, pageSize)](#getgroupscommunityid-pageparam-pagesize)**  


    Get a page of groups.

-   **[getGroups(communityId, pageParam, pageSize, archiveStatus)](#getgroupscommunityid-pageparam-pagesize-archivestatus)**  


    Get a page of groups with an archive status.

-   **[getMember(communityId, membershipId)](#getmembercommunityid-membershipid)**  


    Get information about a group member.

-   **[getMembers(communityId, groupId)](#getmemberscommunityid-groupid)**  


    Get the first page of information about the members of a group.

-   **[getMembers(communityId, groupId, pageParam, pageSize)](#getmemberscommunityid-groupid-pageparam-pagesize)**  


    Get a page of information about the members of a group.

-   **[getMembershipBatch(communityId, membershipIds)](#getmembershipbatchcommunityid-membershipids)**  


    Get information about a list of group memberships.

-   **[getMyChatterSettings(communityId, groupId)](#getmychattersettingscommunityid-groupid)**  


    Get the context user’s Chatter settings for a group.

-   **[getPhoto(communityId, groupId)](#getphotocommunityid-groupid)**  


    Get the photo for a group.

-   **[getRecord(communityId, groupRecordId)](#getrecordcommunityid-grouprecordid)**  


    Get a record associated with a group.

-   **[getRecords(communityId, groupId)](#getrecordscommunityid-groupid)**  


    Get the first page of records associated with a group.

-   **[getRecords(communityId, groupId, pageParam, pageSize)](#getrecordscommunityid-groupid-pageparam-pagesize)**  


    Get a page of records associated with a group.

-   **[inviteUsers(groupId, invite)](#inviteusersgroupid-invite)**  


    Invite internal and external users to join a group.

-   **[postAnnouncement(communityId, groupId, announcement)](#postannouncementcommunityid-groupid-announcement)**  


    Post an announcement to a group.

-   **[removeRecord(communityId, groupRecordId)](#removerecordcommunityid-grouprecordid)**  


    Remove the association of a record with a group.

-   **[requestGroupMembership(communityId, groupId)](#requestgroupmembershipcommunityid-groupid)**  


    Request membership in a private group.

-   **[searchGroups(communityId, q)](#searchgroupscommunityid-q)**  


    Get the first page of groups that match the search criteria.

-   **[searchGroups(communityId, q, pageParam, pageSize)](#searchgroupscommunityid-q-pageparam-pagesize)**  


    Get a page of groups that match the search criteria.

-   **[searchGroups(communityId, q, archiveStatus, pageParam, pageSize)](#searchgroupscommunityid-q-archivestatus-pageparam-pagesize)**  


    Get a page of groups with the archive status that match the search criteria.

-   **[setBannerPhoto(communityId, groupId, fileId, versionNumber)](#setbannerphotocommunityid-groupid-fileid-versionnumber)**  


    Set an uploaded file as the group banner photo.

-   **[setBannerPhoto(communityId, groupId, fileUpload)](#setbannerphotocommunityid-groupid-fileupload)**  


    Set a file that hasn’t been uploaded as the group banner photo.

-   **[setBannerPhotoWithAttributes(communityId, groupId, bannerPhoto)](#setbannerphotowithattributescommunityid-groupid-bannerphoto)**  


    Set and crop an uploaded file as the group banner photo.

-   **[setBannerPhotoWithAttributes(communityId, groupId, bannerPhoto, fileUpload)](#setbannerphotowithattributescommunityid-groupid-bannerphoto-fileupload)**  


    Set and crop a file that hasn’t been uploaded as the group banner photo.

-   **[setPhoto(communityId, groupId, fileId, versionNumber)](#setphotocommunityid-groupid-fileid-versionnumber)**  


    Set an uploaded file as the group photo.

-   **[setPhoto(communityId, groupId, fileUpload)](#setphotocommunityid-groupid-fileupload)**  


    Set a file that hasn’t been uploaded as the group photo.

-   **[setPhotoWithAttributes(communityId, groupId, photo)](#setphotowithattributescommunityid-groupid-photo)**  


    Set and crop an uploaded file as the group photo.

-   **[setPhotoWithAttributes(communityId, groupId, photo, fileUpload)](#setphotowithattributescommunityid-groupid-photo-fileupload)**  


    Set and crop a file that hasn’t been uploaded as the group photo.

-   **[updateGroup(communityId, groupId, groupInput)](#updategroupcommunityid-groupid-groupinput)**  


    Update the settings of a group.

-   **[updateGroupMember(communityId, membershipId, role)](#updategroupmembercommunityid-membershipid-role)**  


    Update the role of a group member.

-   **[updateMyChatterSettings(communityId, groupId, emailFrequency)](#updatemychattersettingscommunityid-groupid-emailfrequency)**  


    Update the context user’s email frequency for a group.

-   **[updateRequestStatus(communityId, requestId, status)](#updaterequeststatuscommunityid-requestid-status)**  


    Update a request to join a private group.

-   **[updateRequestStatus(communityId, requestId, status, responseMessage)](#updaterequeststatuscommunityid-requestid-status-responsemessage)**  


    Update a request to join a private group and optionally provide a message when the request is denied.


### `addMember(communityId, groupId, userId)`

Add a user to a group as a standard member.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupMember addMember(String communityId, String groupId, String userId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _userId_

    - : Type: String

      ID for a user.

#### Return Value

Type: [`ConnectApi.​GroupMember`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-group-member-output.md)

#### Usage

To execute this method, the context user must be the group owner or moderator.

### `addMemberWithRole(communityId, groupId, userId, role)`

Add a user with a role to a group.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupMember addMemberWithRole(String communityId, String groupId, String userId, ConnectApi.GroupMembershipType role)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _userId_

    - : Type: String

      ID for a user.

- _role_

    - : Type: [`ConnectApi.GroupMembershipType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigroupmembershiptype)

      The group membership type. One of these values:

      -   `GroupManager`
      -   `StandardMember`

#### Return Value

Type: [`ConnectApi.​GroupMember`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-group-member-output.md)

#### Usage

To execute this method, the context user must be the group owner or moderator.

### `addRecord(communityId, groupId, recordId)`

Associate a record with a group.

#### API Version

34.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupRecord addRecord(String communityId, String groupId, String recordId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID of the group with which to associate the record.

- _recordId_

    - : Type: String

      ID of the record to associate with the group.

#### Return Value

Type: [`ConnectApi.GroupRecord`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouprecord.md#connectapigrouprecord)

### `createGroup(communityId, groupInput)`

Create a group.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterGroupDetail createGroup(String, communityId, ConnectApi.ChatterGroupInput groupInput)`



#### Parameters

- _communityId_

    - : Type: String,

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupInput_

    - : Type: [`ConnectApi.Chatter​​GroupInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-chattergroupinput.md)

      The properties of the group.

#### Return Value

Type: [`ConnectApi.​Chatter​Group​Detail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-groupdetail.md)

### `deleteBannerPhoto(communityId, groupId)`

Delete the group banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteBannerPhoto(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID of the group.

#### Return Value

Type: Void

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

### `deleteGroup(communityId, groupId)`

Delete a group.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteGroup(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

#### Return Value

Type: Void

### `deleteMember(communityId, membershipId)`

Remove a member from a group.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static Void deleteMember(String communityId, String membershipId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _membershipId_

    - : Type: String

      ID for a membership.

#### Return Value

Type: Void

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

### `deletePhoto(communityId, groupId)`

Delete the group photo.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static Void deletePhoto(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

#### Return Value

Type: Void

#### Usage

This method is only successful when the context user is the group manager or owner, or has Modify All Data permission.

### `getAnnouncements(communityId, groupId)`

Get the first page of announcements in a group.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.AnnouncementPage getAnnouncements(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

#### Return Value

Type: [`ConnectApi.AnnouncementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-announcementpage.md)

#### Usage

To post an announcement, get information about an announcement, update the expiration date of an announcement, or delete an announcement, use the methods of the [`ConnectApi.Announcements`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-announcements-static-methods.md#announcements-methods) class.

### `getAnnouncements(communityId, groupId, pageParam, pageSize)`

Get a page of announcements in a group.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.AnnouncementPage getAnnouncements(String communityId, String groupId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.AnnouncementPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-announcementpage.md)

#### Usage

To post an announcement, get information about an announcement, update the expiration date of an announcement, or delete an announcement, use the methods of the [`ConnectApi.Announcements`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-announcements-static-methods.md#announcements-methods) class.

### `getBannerPhoto(communityId, groupId)`

Get the group banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BannerPhoto getBannerPhoto(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      The ID of the group.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md)

### `getGroup(communityId, groupId)`

Get information about a group.

#### API Version

28.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterGroupDetail getGroup(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

#### Return Value

Type: [`ConnectApi.​Chatter​Group​Detail`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-groupdetail.md)

### `getGroupBatch(communityId, groupIds)`

Get information about a list of groups.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BatchResult[] getGroupBatch(String communityId, List<String> groupIds)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      A list of up to 500 group IDs.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

The `ConnectApi.BatchResult.getResult()` method returns a `ConnectApi.ChatterGroup` object and errors embedded in the results for groups that didn’t load.

#### Example


```apex
// Create a list of groups.
ConnectApi.ChatterGroupPage groupPage = ConnectApi.ChatterGroups.getGroups(null);

// Create a list of group IDs.
List<String> groupIds = new List<String>();
for (ConnectApi.ChatterGroup aGroup : groupPage.groups){
    groupIds.add(aGroup.id); 
}

// Get info about all the groups in the list.
ConnectApi.BatchResult[] batchResults = ConnectApi.ChatterGroups.getGroupBatch(null, groupIds);
    
for (ConnectApi.BatchResult batchResult : batchResults) {
    if (batchResult.isSuccess()) {
        // Operation was successful. 
        // Print the number of members in each group.
        ConnectApi.ChatterGroup aGroup;
        if(batchResult.getResult() instanceof ConnectApi.ChatterGroup) {
           aGroup = (ConnectApi.ChatterGroup) batchResult.getResult();
        }
        System.debug('SUCCESS');
        System.debug(aGroup.memberCount);
    }
    else {
        // Operation failed. Print errors.
        System.debug('FAILURE');
        System.debug(batchResult.getErrorMessage());
    }
}
```

**See Also**  


-   [getMembershipBatch(communityId, membershipIds)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#getmembershipbatchcommunityid-membershipids)

### `getGroupMembershipRequest(communityId, requestId)`

Get information about a request to join a private group.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupMembershipRequest getGroupMembershipRequest(String communityId, String requestId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _requestId_

    - : Type: String

      The ID of a request to join a private group.

#### Return Value

Type: [`ConnectApi.​Group​Membership​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-group-membership-request.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

### `getGroupMembershipRequests(communityId, groupId)`

Get information about every request to join a private group.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupMembershipRequests getGroupMembershipRequests(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

#### Return Value

Type: [`ConnectApi.Group​​MembershipRequests`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-group-membership-requests.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

### `getGroupMembershipRequests(communityId, groupId, status)`

Get information about every request to join a private group that has a specified status.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupMembershipRequests getGroupMembershipRequests(String communityId, String groupId, ConnectApi.GroupMembershipRequestStatus status)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_groupId_**

Type: String

ID for a group.

**_status_**

Type: `ConnectApi.​GroupMembership​RequestStatus`

_status_—Status of a request to join a private group.

-   `Accepted`
-   `Declined`
-   `Pending`

#### Return Value

Type: [`ConnectApi.Group​​MembershipRequests`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-group-membership-requests.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

### `getGroups(communityId)`

Get the first page of groups.

#### API Version

28.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterGroupPage getGroups(String communityId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

#### Return Value

Type: [`ConnectApi.Chatter​​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouppage.md)

### `getGroups(communityId, pageParam, pageSize)`

Get a page of groups.

#### API Version

28.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterGroupPage getGroups(String communityId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.Chatter​​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouppage.md)

### `getGroups(communityId, pageParam, pageSize, archiveStatus)`

Get a page of groups with an archive status.

#### API Version

29.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterGroupPage getGroups(String communityId, Integer pageParam, Integer pageSize, ConnectApi.GroupArchiveStatus archiveStatus)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_pageParam_**

Type: Integer

Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_archiveStatus_**

Type: [`ConnectApi.GroupArchiveStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigrouparchivestatus)

Archive status of groups.

-   `All`—All groups, including groups that are archived and groups that aren’t archived.
-   `Archived`—Groups that are archived.
-   `NotArchived`—Groups that aren’t archived.

If you pass in `null`, the default value is `All`.

#### Return Value

Type: [`ConnectApi.Chatter​​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouppage.md)

### `getMember(communityId, membershipId)`

Get information about a group member.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupMember getMember(String communityId, String membershipId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _membershipId_

    - : Type: String

      ID for a membership.

#### Return Value

Type: [`ConnectApi.​GroupMember`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-group-member-output.md)

### `getMembers(communityId, groupId)`

Get the first page of information about the members of a group.

#### API Version

28.0

#### Available to Guest Users

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupMemberPage getMembers(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

#### Return Value

Type: [`ConnectApi.Group​​MemberPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-groupmemberpage.md)

### `getMembers(communityId, groupId, pageParam, pageSize)`

Get a page of information about the members of a group.

#### API Version

28.0

#### Available to Guest Users

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupMemberPage getMembers(String communityId, String groupId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.Group​​MemberPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-groupmemberpage.md)

### `getMembershipBatch(communityId, membershipIds)`

Get information about a list of group memberships.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BatchResult[] getMembershipBatch(String communityId, List<String> membershipIds)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _membershipIds_

    - : Type: [List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<String>

      A list of up to 500 group membership IDs.

#### Return Value

Type: [`ConnectApi.BatchResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-batch-result.md)[]

The `ConnectApi.BatchResult.getResult()` method returns a `ConnectApi.GroupMember` object and errors embedded in the results for group memberships that didn’t load.

#### Example


```apex
// Get members of a group.
ConnectApi.GroupMemberPage membersPage = ConnectApi.ChatterGroups.getMembers(null, '0F9D00000000oOT');

// Create a list of membership IDs.
List<String> membersList = new List<String>();
for (ConnectApi.GroupMember groupMember : membersPage.members){
    membersList.add(groupMember.id); 
}

// Get info about all group memberships in the list.
ConnectApi.BatchResult[] batchResults = ConnectApi.ChatterGroups.getMembershipBatch(null, membersList);

for (ConnectApi.BatchResult batchResult : batchResults) {
    if (batchResult.isSuccess()) {
        // Operation was successful. 
        // Print the first name of each member.
        ConnectApi.GroupMember groupMember;
        if(batchResult.getResult() instanceof ConnectApi.GroupMember) {
            groupMember = (ConnectApi.GroupMember) batchResult.getResult();
        }
        System.debug('SUCCESS');
        System.debug(groupMember.user.firstName);
    }
    else {
        // Operation failed. Print errors.
        System.debug('FAILURE');
        System.debug(batchResult.getErrorMessage());
    }
}
```

**See Also**  


-   [getGroupBatch(communityId, groupIds)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#getgroupbatchcommunityid-groupids)

### `getMyChatterSettings(communityId, groupId)`

Get the context user’s Chatter settings for a group.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupChatterSettings getMyChatterSettings(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

#### Return Value

Type: [`ConnectApi.Group​​ChatterSettings`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-group-chatter-settings.md)

### `getPhoto(communityId, groupId)`

Get the photo for a group.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo getPhoto(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

### `getRecord(communityId, groupRecordId)`

Get a record associated with a group.

#### API Version

34.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupRecord getRecord(String communityId, String groupRecordId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupRecordId_

    - : Type: String

      ID of the group record.

#### Return Value

Type: [`ConnectApi.GroupRecord`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouprecord.md#connectapigrouprecord)

### `getRecords(communityId, groupId)`

Get the first page of records associated with a group.

#### API Version

33.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupRecordPage getRecords(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

#### Return Value

Type: [`ConnectApi.​GroupRecordPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouprecordpage.md)

### `getRecords(communityId, groupId, pageParam, pageSize)`

Get a page of records associated with a group.

#### API Version

33.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupRecordPage getRecords(String communityId, String groupId, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.​GroupRecordPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouprecordpage.md)

### `inviteUsers(groupId, invite)`

Invite internal and external users to join a group.

#### API Version

39.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Invitations inviteUsers(String groupId, ConnectApi.InviteInput invite)`



#### Parameters

- _groupId_

    - : Type: String

      ID of the group.

- _invite_

    - : Type: [`ConnectApi.InviteInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-invite-collection.md#connectapiinviteinput)

      A `ConnectApi.InviteInput` body.

#### Return Value

Type: [`ConnectApi.Invitations`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-invite-collection.md#connectapiinvitations)

### `postAnnouncement(communityId, groupId, announcement)`

Post an announcement to a group.

#### API Version

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Announcement postAnnouncement(String communityId, String groupId, ConnectApi.AnnouncementInput announcement)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _announcement_

    - : Type: [`ConnectApi.AnnouncementInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-announcement.md)

      A `ConnectApi.AnnouncementInput` object.

#### Return Value

Type: [`ConnectApi.Announcement`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-announcement.md)

#### Usage

Use an announcement to highlight information. Users can discuss, like, and post comments on announcements. Deleting the feed post deletes the announcement.

To post an announcement, get information about an announcement, update the expiration date of an announcement, or delete an announcement, use the methods of the [`ConnectApi.Announcements`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-announcements-static-methods.md#announcements-methods) class.

### `removeRecord(communityId, groupRecordId)`

Remove the association of a record with a group.

#### API Version

34.0

#### Requires Chatter

Yes

#### Signature

`public static Void removeRecord(String communityId, String groupRecordId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupRecordId_

    - : Type: String

      ID of the group record.

#### Return Value

Type: Void

### `requestGroupMembership(communityId, groupId)`

Request membership in a private group.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupMembershipRequest requestGroupMembership(String communityId, String groupId)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

#### Return Value

Type: [`ConnectApi.​Group​Membership​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-group-membership-request.md)

#### Sample: Requesting to Join a Private Group

This sample code calls `ConnectApi.ChatterGroups.requestGroupMembership` to request to join a private group.


```apex
String communityId = null;
ID groupId = '0F9x00000000hAZ';

ConnectApi.GroupMembershipRequest membershipRequest = ConnectApi.ChatterGroups.requestGroupMembership(communityId, groupId);

```

### `searchGroups(communityId, q)`

Get the first page of groups that match the search criteria.

#### API Version

28.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterGroupPage searchGroups(String communityId, String q)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm). Can be specified as `null`.

#### Return Value

Type: [`ConnectApi.Chatter​​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouppage.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchGroups(communityId, q, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#settestsearchgroupscommunityid-q-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchGroups(communityId, q, pageParam, pageSize)`

Get a page of groups that match the search criteria.

#### API Version

28.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterGroupPage searchGroups(String communityId, String q, Integer pageParam, Integer pageSize)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm). Can be specified as `null`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.Chatter​​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouppage.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchGroups(communityId, q, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#settestsearchgroupscommunityid-q-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `searchGroups(communityId, q, archiveStatus, pageParam, pageSize)`

Get a page of groups with the archive status that match the search criteria.

#### API Version

29.0

#### Available to Guest Users

31.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterGroupPage searchGroups(String communityId, String q, ConnectApi.GroupArchiveStatus archiveStatus, Integer pageParam, Integer pageSize)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm). Can be specified as `null`.

**_archiveStatus_**

Type: [`ConnectApi.GroupArchiveStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigrouparchivestatus)

Archive status of groups.

-   `All`—All groups, including groups that are archived and groups that aren’t archived.
-   `Archived`—Groups that are archived.
-   `NotArchived`—Groups that aren’t archived.

**_pageParam_**

Type: Integer

Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

#### Return Value

Type: [`ConnectApi.Chatter​​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouppage.md)

#### Usage

To test code that uses this method, use the matching set test method (prefix the method name with `setTest`). Use the set test method with the same parameters or the code throws an exception.

**See Also**  


-   [setTestSearchGroups(communityId, q, archiveStatus, pageParam, pageSize, result)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#settestsearchgroupscommunityid-q-archivestatus-pageparam-pagesize-result)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setBannerPhoto(communityId, groupId, fileId, versionNumber)`

Set an uploaded file as the group banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhoto(String communityId, String groupId, String fileId, Integer versionNumber)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      The ID of the group.

- _fileId_

    - : Type: String

      The ID of the already uploaded file. The key prefix must be 069, and the image must be smaller than 8 MB.

- _versionNumber_

    - : Type: Integer

      Version number of the existing file. Specify either an existing version number or, to get the latest version, specify `null`.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

Photos are processed asynchronously and might not be visible right away.

### `setBannerPhoto(communityId, groupId, fileUpload)`

Set a file that hasn’t been uploaded as the group banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhoto(String communityId, String groupId, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      The ID of the group.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

Photos are processed asynchronously and might not be visible right away.

### `setBannerPhotoWithAttributes(communityId, groupId, bannerPhoto)`

Set and crop an uploaded file as the group banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhotoWithAttributes(String communityId, String groupId, ConnectApi.BannerPhotoInput bannerPhoto)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      The ID of the group.

- _bannerPhoto_

    - : Type: [`ConnectApi.BannerPhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-banner-photo.md)

      A `ConnectApi.BannerPhotoInput` object that specifies the ID and version of the file, and how to crop the file.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

Photos are processed asynchronously and might not be visible right away.

### `setBannerPhotoWithAttributes(communityId, groupId, bannerPhoto, fileUpload)`

Set and crop a file that hasn’t been uploaded as the group banner photo.

#### API Version

36.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.BannerPhoto setBannerPhotoWithAttributes(String communityId, String groupId, ConnectApi.BannerPhotoInput bannerPhoto, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      The ID of the group.

- _bannerPhoto_

    - : Type: [`ConnectApi.BannerPhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-banner-photo.md)

      A `ConnectApi.BannerPhotoInput` object specifying the cropping parameters.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-banner-photo.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

Photos are processed asynchronously and might not be visible right away.

### `setPhoto(communityId, groupId, fileId, versionNumber)`

Set an uploaded file as the group photo.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhoto(String communityId, String groupId, String fileId, Integer versionNumber)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _fileId_

    - : Type: String

      ID of a file already uploaded. The key prefix must be 069, and the file must be an image that is smaller than 2 GB.

- _versionNumber_

    - : Type: Integer

      Version number of the existing file. Specify either an existing version number or, to get the latest version, specify `null`.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

Photos are processed asynchronously and might not be visible right away.

#### Sample: Updating a Group Photo with an Existing File

When a group is created, it doesn’t have a group photo. You can set an existing photo that has already been uploaded to Salesforce as the group photo. The key prefix must be 069 and the file size must be less than 2 GB.


```apex
String communityId = null;
ID groupId = '0F9x00000000hAK';
ID fileId = '069x00000001Ion';

// Set photo
ConnectApi.Photo photo = ConnectApi.ChatterGroups.setPhoto(communityId, groupId, fileId, null);

```

### `setPhoto(communityId, groupId, fileUpload)`

Set a file that hasn’t been uploaded as the group photo.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhoto(String communityId, String groupId, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

Photos are processed asynchronously and might not be visible right away.

#### Sample: Uploading a New File and Using It as a Group Photo

When a group is created, it doesn’t have a group photo. You can upload a photo and set it as the group photo.


```apex
String communityId = null;
ID groupId = '0F9x00000000hAP';
ID photoId = '069x00000001Ioo';

// Set photo
List<ContentVersion> groupPhoto = [Select c.VersionData From ContentVersion c where ContentDocumentId=:photoId];
ConnectApi.BinaryInput binary = new ConnectApi.BinaryInput(groupPhoto.get(0).VersionData, 'image/png', 'image.png');
ConnectApi.Photo photo = ConnectApi.ChatterGroups.setPhoto(communityId, groupId, binary);

```

### `setPhotoWithAttributes(communityId, groupId, photo)`

Set and crop an uploaded file as the group photo.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhotoWithAttributes(String communityId, String groupId, ConnectApi.PhotoInput photo)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _photo_

    - : Type: [`ConnectApi.PhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-photoinput.md)

      A `ConnectApi.PhotoInput` object that specifies the ID and version of the file, and how to crop the file.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

Photos are processed asynchronously and might not be visible right away.

### `setPhotoWithAttributes(communityId, groupId, photo, fileUpload)`

Set and crop a file that hasn’t been uploaded as the group photo.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.Photo setPhotoWithAttributes(String communityId, String groupId, ConnectApi.PhotoInput photo, ConnectApi.BinaryInput fileUpload)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _photo_

    - : Type: [`ConnectApi.PhotoInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-photoinput.md)

      A `ConnectApi.PhotoInput` object that specifies how to crop the file specified in _fileUpload_.

- _fileUpload_

    - : Type: [`ConnectApi.Binary​​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-binary.md)

      File to use as the photo. The content type must be usable as an image.

#### Return Value

Type: [`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-photo.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

Photos are processed asynchronously and might not be visible right away.

### `updateGroup(communityId, groupId, groupInput)`

Update the settings of a group.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterGroup updateGroup(String communityId, String groupId, ConnectApi.ChatterGroupInput groupInput)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _groupId_

    - : Type: String

      ID for a group.

- _groupInput_

    - : Type: [`ConnectApi.Chatter​​GroupInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/input-classes/apex-connectapi-input-chattergroupinput.md)

      A `ConnectApi.ChatterGroupInput` object.

#### Return Value

Type: [`ConnectApi.ChatterGroup`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatter-group.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission. Use this method to update any settings in the `ConnectApi.ChatterGroupInput` class. These settings include the group title and text in the “Information” section, whether the group is public or private, and whether the group is archived.

#### Example

This example archives a group.


```apex
String groupId = '0F9D00000000qSz';
String communityId = null;

ConnectApi.Chatter​​GroupInput groupInput = new ConnectApi.Chatter​​GroupInput();
groupInput.isArchived = true;

ConnectApi.ChatterGroups.updateGroup(communityId, groupId, groupInput);
```

### `updateGroupMember(communityId, membershipId, role)`

Update the role of a group member.

#### API Version

29.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.ChatterGroup updateGroupMember(String communityId, String membershipId, ConnectApi.GroupMembershipType role)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _membershipId_

    - : Type: String

      ID for a membership.

- _role_

    - : Type: [`ConnectApi.GroupMembershipType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigroupmembershiptype)

      The group membership type. One of these values:

      -   `GroupManager`
      -   `StandardMember`

#### Return Value

Type: [`ConnectApi.ChatterGroup`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-chatter-group.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

### `updateMyChatterSettings(communityId, groupId, emailFrequency)`

Update the context user’s email frequency for a group.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupChatterSettings updateMyChatterSettings(String communityId, String groupId, ConnectApi.GroupEmailFrequency emailFrequency)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_groupId_**

Type: String

ID for a group.

**_emailFrequency_**

Type: [`ConnectApi.​GroupEmail​Frequency`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigroupemailfrequency)

Frequency with which a user receives email.

-   `EachPost`
-   `DailyDigest`
-   `WeeklyDigest`
-   `Never`
-   `UseDefault`

The value `UseDefault` uses the value set in a call to [`updateChatterSettings(communityId, userId, defaultGroupEmailFrequency)`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-chatterusers-static-methods.md#updatechattersettingscommunityid-userid-defaultgroupemailfrequency).

#### Return Value

Type: [`ConnectApi.Group​​ChatterSettings`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-group-chatter-settings.md)

### `updateRequestStatus(communityId, requestId, status)`

Update a request to join a private group.

#### API Version

28.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupMembershipRequest updateRequestStatus(String communityId, String requestId, ConnectApi.GroupMembershipRequestStatus status)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _requestId_

    - : Type: String

      ID for a request to join a private group.

- _status_

    - : Type: [`ConnectApi.​GroupMembership​RequestStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigroupmembershiprequeststatus)

      Status of the request:

      -   `Accepted`
      -   `Declined`

      The `Pending` value of the enum is not valid in this method.

#### Return Value

Type: [`ConnectApi.​Group​Membership​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-group-membership-request.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

#### Sample: Accepting or Declining a Request to Join a Private Group

This sample code calls `ConnectApi.ChatterGroups.updateRequestStatus` and passes it the membership request ID and an `ConnectApi.GroupMembershipRequestStatus.Accepted` status. You can also pass `ConnectApi.GroupMembershipRequestStatus.Declined`.


```apex
String communityId = null;
ID groupId = '0F9x00000000hAZ';
String requestId = '0I5x000000001snCAA';

ConnectApi.GroupMembershipRequest membershipRequestRep = ConnectApi.ChatterGroups.updateRequestStatus(communityId, requestId, 
ConnectApi.GroupMembershipRequestStatus.Accepted);
```

### `updateRequestStatus(communityId, requestId, status, responseMessage)`

Update a request to join a private group and optionally provide a message when the request is denied.

#### API Version

35.0

#### Requires Chatter

Yes

#### Signature

`public static ConnectApi.GroupMembershipRequest updateRequestStatus(String communityId, String requestId, ConnectApi.GroupMembershipRequestStatus status, String responseMessage)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _requestId_

    - : Type: String

      ID for a request to join a private group.

- _status_

    - : Type: [`ConnectApi.GroupMembershipRequestStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigroupmembershiprequeststatus)

      Status of the request:

      -   `Accepted`
      -   `Declined`

      The `Pending` value of the enum is not valid in this method.

- _responseMessage_

    - : Type: String

      Provide a message to the user if their membership request is declined. The value of this property is used only when the value of the `status` property is `Declined`.

      The maximum length is 756 characters.

#### Return Value

Type: [`ConnectApi.​Group​Membership​Request`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-group-membership-request.md)

#### Usage

This method is successful only when the context user is the group manager or owner, or has Modify All Data permission.

## ChatterGroups Test Methods

These test methods are for `ChatterGroups`. All methods are static.

For information about using these methods to test your `ConnectApi` code, see [Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html).

### `setTestSearchGroups(communityId, q, result)`

Register a `ConnectApi.ChatterGroupPage` object to be returned when the matching `ConnectApi.searchGroups` method is called in a test context. Use the test method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestSearchGroups(String communityId, String q, ConnectApi.ChatterGroupPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm). Can be specified as `null`.

- _result_

    - : Type: [`ConnectApi.Chatter​​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouppage.md)

      Test `ConnectApi.ChatterGroupPage` object.

#### Return Value

Type: Void

**See Also**  


-   [searchGroups(communityId, q)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#searchgroupscommunityid-q)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchGroups(communityId, q, pageParam, pageSize, result)`

Register a `ConnectApi.ChatterGroupPage` object to be returned when the matching `ConnectApi.searchGroups` method is called in a test context. Use the test method with the same parameters or you receive an exception.

#### API Version

28.0

#### Signature

`public static Void setTestSearchGroups(String communityId, String q, Integer pageParam, Integer pageSize, ConnectApi.ChatterGroupPage result)`



#### Parameters

- _communityId_

    - : Type: String

      ID for an Experience Cloud site, `internal`, or `null`.

- _q_

    - : Type: String

      Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm). Can be specified as `null`.

- _pageParam_

    - : Type: Integer

      Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

- _pageSize_

    - : Type: Integer

      Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

- _result_

    - : Type: [`ConnectApi.Chatter​​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouppage.md)

      Test `ConnectApi.ChatterGroupPage` object.

#### Return Value

Type: Void

**See Also**  


-   [searchGroups(communityId, q, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#searchgroupscommunityid-q-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

### `setTestSearchGroups(communityId, q, archiveStatus, pageParam, pageSize, result)`

Register a `ConnectApi.ChatterGroupPage` object to be returned when the matching `ConnectApi.searchGroups` method is called in a test context. Use the test method with the same parameters or you receive an exception.

#### API Version

29.0

#### Signature

`public static Void setTestSearchGroups(String communityId, String q, ConnectApi.GroupArchiveStatus, archiveStatus, Integer pageParam, Integer pageSize, ConnectApi.ChatterGroupPage result)`



#### Parameters

**_communityId_**

Type: String

ID for an Experience Cloud site, `internal`, or `null`.

**_q_**

Type: String

Specifies the string to search. The search string must contain at least two characters, not including wildcards. See [Wildcards](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/intro_wildcards.htm). Can be specified as `null`.

**_archiveStatus_**

Type: [`ConnectApi.GroupArchiveStatus`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigrouparchivestatus)

Archive status of groups.

-   `All`—All groups, including groups that are archived and groups that aren’t archived.
-   `Archived`—Groups that are archived.
-   `NotArchived`—Groups that aren’t archived.

**_pageParam_**

Type: Integer

Number of the page you want returned. Starts at 0. If you pass in `null` or 0, the first page is returned.

**_pageSize_**

Type: Integer

Specifies the number of items per page. Valid values are from 1 through 100. If you pass in `null`, the default size is 25.

**_result_**

Type: [`ConnectApi.Chatter​​​GroupPage`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-grouppage.md)

Test `ConnectApi.ChatterGroupPage` object.

#### Return Value

Type: Void

**See Also**  


-   [searchGroups(communityId, q, archiveStatus, pageParam, pageSize)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#searchgroupscommunityid-q-archivestatus-pageparam-pagesize)
-   [*Apex Developer Guide*: Testing ConnectApi Code](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-testingapex.html)

