---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e397228e2c94424aa06ec7a14e496a38b95aa234d650a362f465685255314fa8
title: CollaborationGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-collaborationgroup.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-collaborationgroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52e57b6fa2b40d08e970345cf4110ee17234dd68c64f286583ba2ebee20f4189
products:
  - Salesforce Platform
---

# CollaborationGroup

Represents a Chatter group. This object is available in API version 19.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [CollaborationGroup](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_collaborationgroup.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AnnouncementId`|Announcement ID|reference| |18| | |
|`BannerPhotoUrl`|Banner Photo URL|url| |1024| | |
|`CanHaveGuests`|Allow customers|boolean| | | | |
|`CollaborationType`|Access Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |1000| | |
|`FullPhotoUrl`|Url for full-sized Photo|url| |1024| | |
|`GroupEmail`|Group Email|email| |1000| | |
|`HasPrivateFieldsAccess`|Has Private Fields Access|boolean| | | | |
|`Id`|Group Id|id| |18| | |
|`InformationBody`|Information|textarea| |4000| | |
|`InformationTitle`|Information Title|string| |30| | |
|`IsArchived`|Archive|boolean| | | | |
|`IsAutoArchiveDisabled`|Disable automatic archiving|boolean| | | | |
|`IsBroadcast`|Broadcast Only|boolean| | | | |
|`LastFeedModifiedDate`|Last Feed Modified Date|datetime| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MediumPhotoUrl`|URL for medium profile photo|url| |1024| | |
|`MemberCount`|Member Count|int|9| | | |
|`Name`|Name|string| |40| | |
|`NetworkId`|Network ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`SmallPhotoUrl`|Photo|url| |1024| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## CollaborationGroupFeed

Feed tracking for CollaborationGroup.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Feed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BestCommentId`|Best Comment ID|reference| |18| | |
|`Body`|Body|textarea| |10000| | |
|`CommentCount`|Comment Count|int|9| | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Feed Item ID|id| |18| | |
|`InsertedById`|InsertedBy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsRichText`|Is Rich Text|boolean| | | | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LikeCount`|Like Count|int|9| | | |
|`LinkUrl`|Link URL|url| |1000| | |
|`NetworkScope`|Network Scope|picklist| |40| | |
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |
|`Visibility`|Visibility|picklist| |40| | |

