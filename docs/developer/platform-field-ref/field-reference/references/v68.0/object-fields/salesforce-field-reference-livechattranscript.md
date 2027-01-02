---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19177c3e214b591ee929f38e13715396bf756703ac0443960fccf7b7e2f07b06
title: LiveChatTranscript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-livechattranscript.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-livechattranscript.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a2206034ee3de1a2df2b7adb5fe6fd453317fc144f445b9aee670a097611a427
products:
  - Salesforce Platform
---

# LiveChatTranscript

This object is automatically created for each Live Agent chat session and stores information about the session. This object is available in API version 24.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LiveChatTranscript](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechattranscript.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Abandoned`|Abandoned After|int|9| | | |
|`AccountId`|Account ID|reference| |18| | |
|`AverageResponseTimeOperator`|Agent Average Response Time|int|9| | | |
|`AverageResponseTimeVisitor`|Visitor Average Response Time|int|9| | | |
|`Body`|Body|textarea| |131072| | |
|`Browser`|Browser|string| |200| | |
|`BrowserLanguage`|Browser Language|string| |200| | |
|`CaseId`|Case ID|reference| |18| | |
|`ChatDuration`|Chat Duration|int|9| | | |
|`ChatKey`|Chat Key|string| |200| | |
|`ContactId`|Contact ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndTime`|End Time|datetime| | | | |
|`EndedBy`|Ended By|picklist| |255| | |
|`Id`|Chat Transcript ID|id| |18| | |
|`IpAddress`|Visitor IP Address|string| |39| | |
|`IsChatbotSession`|Is Chatbot Session|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeadId`|Lead ID|reference| |18| | |
|`LiveChatButtonId`|Chat Button ID|reference| |18| | |
|`LiveChatDeploymentId`|Chat Deployment ID|reference| |18| | |
|`LiveChatVisitorId`|Chat Visitor ID|reference| |18| | |
|`Location`|Location|string| |200| | |
|`MaxResponseTimeOperator`|Agent Maximum Response Time|int|9| | | |
|`MaxResponseTimeVisitor`|Visitor Maximum Response Time|int|9| | | |
|`Name`|Chat Transcript Name|string| |255| | |
|`OperatorMessageCount`|Agent Message Count|int|9| | | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Platform`|Platform|string| |200| | |
|`ReferrerUri`|Referring Site|string| |200| | |
|`RequestTime`|Request Time|datetime| | | | |
|`ScreenResolution`|Screen Resolution|string| |200| | |
|`SkillId`|Skill ID|reference| |18| | |
|`StartTime`|Start Time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`SupervisorTranscriptBody`|Supervisor Transcript Body|textarea| |131072| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UserAgent`|User Agent|string| |200| | |
|`VisitorMessageCount`|Visitor Message Count|int|9| | | |
|`VisitorNetwork`|Network|string| |200| | |
|`WaitTime`|Wait Time|int|9| | | |

## LiveChatTranscriptFeed

Feed tracking for LiveChatTranscript.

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

## LiveChatTranscriptHistory

History for tracked fields of LiveChatTranscript.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Chat Transcript History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LiveChatTranscriptId`|Chat Transcript ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## LiveChatTranscriptShare

Represents a sharing entry on a LiveChatTranscript object. This object is available in API version 24.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [LiveChatTranscriptShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_livechattranscriptshare.htm) in the *Object Reference for the Salesforce Platform*.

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

