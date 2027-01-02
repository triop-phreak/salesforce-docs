---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ced6e3b2e0782d44635689e5dc6fd436c864a9b442971fd70dd1c1c8e8c95e7
title: ConnectApi.AnnouncementInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-announcement.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-announcement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bba222cbd05d24e508e9cdcfe00939295c8ecc8f938cacc07ef53163d9fa0adc
products:
  - Salesforce Platform
---

# ConnectApi.AnnouncementInput

An announcement.

|Property|Type|Description|Required or Optional|Available|
|--------|----|-----------|--------------------|---------|
|`body`|[`ConnectApi.MessageBodyInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-msgbody.md)|Text of the announcement.|Required for creating an announcement if `feedItemId` isn’t specified<br/>Don’t specify for updating an announcement.|31.0|
|`expirationDate`|Datetime|The Salesforce UI displays an announcement until 11:59 p.m. on this date unless another announcement is posted first. The Salesforce UI ignores the time value in the `expirationDate`. However, you can use the time value to create your own display logic in your own UI.|Required for creating an announcement<br/>Optional for updating an announcement|31.0|
|`feedItemId`|String|ID of an `AdvancedTextPost` feed item that is the body of the announcement.|Required for creating an announcement if `body` isn’t specified<br/>Don’t specify for updating an announcement.|36.0|
|`isArchived`|Boolean|Specifies whether the announcement is archived.|Optional|36.0|
|`parentId`|String|ID of the parent entity for the announcement, that is, a group ID when the announcement appears in a group.|Required for creating an announcement if `feedItemId` isn’t specified<br/>Don’t specify for updating an announcement.|36.0|
|`sendEmails`|Boolean|Specifies whether the announcement is sent as an email to all group members regardless of their email setting for the group. If Chatter emails aren’t enabled for the organization, announcement emails aren’t sent. Default value is `false`.|Optional for creating an announcement<br/>Don’t specify for updating an announcement|36.0|

**See Also**  


-   [postAnnouncement(communityId, groupId, announcement)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-chattergroups-static-methods.md#postannouncementcommunityid-groupid-announcement)
-   [postAnnouncement(communityId, announcement)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-announcements-static-methods.md#postannouncementcommunityid-announcement)

