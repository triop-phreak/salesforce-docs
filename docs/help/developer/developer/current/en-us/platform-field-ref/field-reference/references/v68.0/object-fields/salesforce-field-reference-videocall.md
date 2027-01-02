---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84cce73b4f83f98d234462b606b1777bb246cbc77a5fcf6833a50e8aabb05a8f
title: VideoCall
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-videocall.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-videocall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b622aef2a56f233a89d908ed6420c4fc8c9e0fa25d53320b677a34775d40a28
products:
  - Salesforce Platform
---

# VideoCall

Represents a video call. One VideoCall record can be related to several VideoCallRecording records — for example, a video call can have several video recordings and a transcript. As well, one video call record can be associated with several video call participant records. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [VideoCall](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_videocall.htm) in the *Agentforce Life Sciences Developer Guide* and *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AcceptanceTimeStamp`|Acceptance Time|datetime| | | | |
|`ConsentedUserId`|User ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Description`|Description|textarea| |32000| | |
|`DurationInSeconds`|Call Duration|int|8| | | |
|`EndDateTime`|Call Ended|datetime| | | | |
|`EventId`|Activity ID|reference| |18| | |
|`ExternalId`|External Id|string| |255| | |
|`HostId`|User ID|reference| |18| | |
|`Id`|Video Call ID|id| |18| | |
|`IntelligenceScore`|Intelligence Score|int|8| | | |
|`IsCallCoachingIncluded`|Is Call Coaching Included|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsDiarizationOptIn`|Is Diarization Opted In|boolean| | | | |
|`IsLegacyProcessingSkipped`|Is Legacy Processing Skipped|boolean| | | | |
|`IsRecorded`|Is Recorded|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MeetingType`|Meeting Type|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`StartDateTime`|Call Started|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TranscribedLanguage`|Language|string| |10| | |
|`UsageType`|Usage Type|picklist| |255| | |
|`VendorMeetingKey`|Vendor Meeting Key|string| |255| | |
|`VendorMeetingUuid`|Vendor Meeting Uuid|string| |255| | |
|`VendorName`|Provider|picklist| |255| | |

## VideoCallFeed

Feed tracking for VideoCall.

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

## VideoCallShare

Sharing for VideoCall.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccessLevel`|Custom Object Access|picklist| |40| | |
|`Id`|Custom Object Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`ParentId`|Parent ID|reference| |18| | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

