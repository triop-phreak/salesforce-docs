---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 616e7f0a8f8a17833842c4fe4358e5ce2e8fad1aa7f459941eff099e98483029
title: MessagingSession
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-messagingsession.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-messagingsession.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4db3c55abaf4774011c86dbce0c3a61085a4cc34ad61bdf4bbf0d12fc07a662d
products:
  - Salesforce Platform
---

# MessagingSession

Represents a session on a Messaging channel. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [MessagingSession](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_messagingsession.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AcceptTime`|Accept Time|datetime| | | | |
|`AgentMessageCount`|Agent Message Count|int|9| | | |
|`AgentType`|Agent Type|picklist| |255| | |
|`CampaignId`|Campaign ID|reference| |18| | |
|`CaseId`|Case ID|reference| |18| | |
|`ChannelEndUserFormula`|Concatenated Messaging Channel and Messaging User|string| |50| | |
|`ChannelGroup`|Group|string| |255| | |
|`ChannelIntent`|Intent|string| |255| | |
|`ChannelKey`|Channel Key|string| |150| | |
|`ChannelLocale`|Locale|string| |255| | |
|`ChannelName`|Channel Name|string| |80| | |
|`ChannelType`|Channel Type|picklist| |255| | |
|`ConversationId`|Conversation ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndTime`|End Time|datetime| | | | |
|`EndUserAccountId`|Account ID|reference| |18| | |
|`EndUserContactId`|Contact ID|reference| |18| | |
|`EndUserLanguage`|Messaging User Language|picklist| |255| | |
|`EndUserMessageCount`|End User Message Count|int|9| | | |
|`EndedByType`|Ended By Type|picklist| |255| | |
|`Id`|Messaging Session ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`Issue__c`|Issue|textarea| |32768| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeadId`|Lead ID|reference| |18| | |
|`MessagingChannelId`|Messaging Channel ID|reference| |18| | |
|`MessagingEndUserId`|Messaging User ID|reference| |18| | |
|`Name`|Messaging Session Name|string| |255| | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`Origin`|Origin|picklist| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PreviewDetails`|Preview Details|string| |255| | |
|`Resolution__c`|Resolution|textarea| |32768| | |
|`SessionKey`|Session Key|string| |36| | |
|`StartTime`|Start Time|datetime| | | | |
|`Status`|Status|picklist| |255| | |
|`Summary__c`|Summary|textarea| |32768| | |
|`SuspendedByType`|Suspended By Type|picklist| |255| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TargetUserId`|User ID|reference| |18| | |

## MessagingSessionFeed

Feed tracking for MessagingSession.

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

## MessagingSessionHistory

History for tracked fields of MessagingSession.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Messaging Session History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MessagingSessionId`|Messaging Session ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## MessagingSessionShare

Sharing for MessagingSession.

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

