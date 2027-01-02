---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1837009fbcb52c161165e2f53535507914b20d44e9a6a0cb50c0cb338add2837
title: ConnectApi.ChatterGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-chatter-group.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-chatter-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a7fd0ac3e7d4eada03fb8587a4c97656ee93a7c26a3cf7f7fc053ee9a3cd651
products:
  - Salesforce Platform
---

# ConnectApi.ChatterGroup

Chatter group.

This class is abstract.

Subclass of [ConnectApi.ActorWithId](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-actorwithidoutput.md).

Superclass of:

-   [ConnectApi.ChatterGroupDetail](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-groupdetail.md)
-   [ConnectApi.ChatterGroupSummary](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-groupsummary.md)

|Name|Type|Description|Available Version|
|----|----|-----------|-----------------|
|`additional​Label`|String|An extra label for the group, for example, “Archived,” “Private,” or “Private With Customers.” If there isn’t an extra label, the value is `null`.|30.0|
|`announcement`|[`ConnectApi.​Announcement`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-announcement.md)|The current announcement for this group. An announcement displays in a designated location in the Salesforce UI until 11:59 p.m. on its expiration date, unless it’s deleted or replaced by another announcement.|31.0|
|`bannerPhoto`|[`ConnectApi.BannerPhoto`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-banner-photo.md)|The banner photo for the group.|36.0|
|`canHave​ChatterGuests`|Boolean|`true` if this group allows Chatter guests.|28.0|
|`community`|[`ConnectApi.​​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|Information about the Experience Cloud site the group is in.|28.0|
|`description`|String|Group’s description.|28.0|
|`emailTo​ChatterAddress`|String|Group’s email address for posting to this group by email.<br/>Returns `null` if Chatter emails and posting to Chatter by email aren’t both enabled in your organization.|30.0|
|`isArchived`|Boolean|Specifies whether the group is archived (`true`) or not (`false`).|29.0|
|`isAuto​ArchiveDisabled`|Boolean|Specifies whether automatic archiving is disabled for the group (`true`) or not (`false`).|29.0|
|`isBroadcast`|Boolean|Specifies whether the group is a broadcast group (`true`) or not (`false`). In a broadcast group, only group owners and managers can post to the group.|36.0|
|`lastFeedElement​PostDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z, of the most recent feed element posted to the group.|31.0|
|`lastFeedItem​PostDate`|Datetime|ISO 8601 date string, for example, 2011-02-25T18:24:31.000Z, of the most recent feed item posted to the group.<br/>Use `lastFeedElementPosted`.|28.0–30.0|
|`memberCount`|Integer|Total number of group members.|28.0|
|`myRole`|[`ConnectApi.​GroupMembershipType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigroupmembershiptype)|Type of membership the user has with the group.<ul><li>`GroupOwner`</li><li>`GroupManager`</li><li>`NotAMember`</li><li>`NotAMemberPrivateRequested`</li><li>`StandardMember`</li></ul>|28.0|
|`mySubscription`|[`ConnectApi.​Reference`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-reference.md)|If the context user is a member of this group, contains information about that subscription; otherwise, returns `null`.|28.0|
|`name`|String|Name of the group.|28.0|
|`owner`|[`ConnectApi.​UserSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-user-summary.md)|Information about the owner of the group.|28.0|
|`photo`|[`ConnectApi.Photo`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-photo.md)|Information about the group photo.|28.0|
|`visibility`|[`Connectapi.​GroupVisibility​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapigroupvisibilitytype)|Group visibility type. Valid values are: <ul><li>`PrivateAccess`—Only members of the group can see posts to this group.</li><li>`PublicAccess`—All users within the Experience Cloud site can see posts to this group.</li><li>`Unlisted`—Reserved for future use.</li></ul>|28.0|

