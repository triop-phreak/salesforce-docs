---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e15a6ece2153d63f2537ca8fa95a616e4c684fdb2b35c54476a3cce4579f4258
title: SocialPost
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-socialpost.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-socialpost.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06745924d7711329012f83b2431705dbdd6df2c5aa7d49a6d0e008f1af2fb07f
products:
  - Salesforce Platform
---

# SocialPost

Represents a snapshot of a post on a social network such as a Facebook or Twitter. This object is available in API version 23.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [SocialPost](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_socialpost.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AnalyzerScore`|Analyzer Score|double| | |18|3|
|`AssignedTo`|Assigned To|string| |255| | |
|`AttachmentType`|Attachment Type|picklist| |255| | |
|`AttachmentUrl`|Attachment URL|url| |255| | |
|`Classification`|Classification|picklist| |40| | |
|`CommentCount`|Comment Count|int|9| | | |
|`Content`|Message|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrencyIsoCode`|Currency ISO Code|picklist| |3| | |
|`DeletedById`|Deleted By ID|reference| |18| | |
|`EngagementLevel`|Engagement Level|picklist| |40| | |
|`ExternalPostId`|External Post Id|string| |255| | |
|`Handle`|Social Handle|string| |255| | |
|`HarvestDate`|Harvest Date|datetime| | | | |
|`Headline`|Headline|string| |255| | |
|`HiddenById`|Hidden By ID|reference| |18| | |
|`Id`|Social Post ID|id| |18| | |
|`InboundLinkCount`|Inbound Link Count|int|9| | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsOutbound`|Is Outbound|boolean| | | | |
|`KeywordGroupName`|Keyword Group Name|string| |255| | |
|`Language`|Language|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LikedBy`|Liked By|string| |255| | |
|`LikesAndVotes`|Likes and Votes|int|9| | | |
|`MediaProvider`|Social Studio Media Provider|string| |255| | |
|`MediaType`|Social Studio Media Type|string| |255| | |
|`MessageType`|Message Type|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`Notes`|Notes|textarea| |32000| | |
|`OutboundSocialAccountId`|Managed Social Account ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentId`|Parent ID|reference| |18| | |
|`PersonaId`|Social Persona ID|reference| |18| | |
|`PostPriority`|Post Priority|string| |255| | |
|`PostTags`|Post Tags|textarea| |32000| | |
|`PostUrl`|Post URL|url| |255| | |
|`Posted`|Posted Date|datetime| | | | |
|`Provider`|Social Network|picklist| |255| | |
|`R6PostId`|Social Studio Post Id|string| |255| | |
|`R6SourceId`|Social Studio Source Id|string| |255| | |
|`R6TopicId`|Social Studio Topic Id|string| |255| | |
|`Recipient`|Recipient|string| |255| | |
|`RecipientType`|Recipient Type|string| |255| | |
|`ReplyToId`|In Reply To ID|reference| |18| | |
|`ResponseContextExternalId`|Response Context|string| |255| | |
|`ReviewScale`|Review Scale|double| | |18|2|
|`ReviewScore`|Review Score|double| | |18|2|
|`ReviewedStatus`|Reviewed Status|picklist| |40| | |
|`Sentiment`|Sentiment|picklist| |255| | |
|`Shares`|Shares|int|9| | | |
|`SourceTags`|Source Tags|textarea| |32000| | |
|`SpamRating`|Spam Rating|picklist| |255| | |
|`Status`|Status|picklist| |255| | |
|`StatusMessage`|Status Message|textarea| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`ThreadSize`|Thread Size|int|9| | | |
|`TopicProfileName`|Topic Profile Name|string| |255| | |
|`TopicType`|Topic Type|picklist| |255| | |
|`TruncatedContent`|Message Clipping|string| |255| | |
|`UniqueCommentors`|Unique Commentors|int|9| | | |
|`ViewCount`|View Count|int|9| | | |
|`WhoId`|Who ID|reference| |18| | |

## SocialPostFeed

Feed tracking for SocialPost.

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

## SocialPostHistory

History for tracked fields of SocialPost.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Social Post History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`SocialPostId`|Social Post ID|reference| |18| | |

## SocialPostShare

Sharing for SocialPost.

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

