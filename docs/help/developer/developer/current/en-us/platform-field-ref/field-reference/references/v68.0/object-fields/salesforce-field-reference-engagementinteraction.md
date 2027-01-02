---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8c88ed51286f815854dee59039c5d86b14340c10883f415bfb389f8702599a3
title: EngagementInteraction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-engagementinteraction.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-engagementinteraction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8fe256d4beffeab5656b7b0ef37644b1da0d79c84b77a6cda65dfab2558244c1
products:
  - Salesforce Platform
---

# EngagementInteraction

Represents information about an interaction between a service representative or any other specialist in an organization and the organization’s customer. Engagement interactions can be initiated through communication channels and can cover one or more topics. For example, a customer can initiate an engagement interaction by calling a service representative to inquire about an insurance claim. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see EngagementInteraction in the *Agentforce Health Developer Guide*, *Industries Common Resources Developer Guide*, and *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AttendeeVerificationTime`|Attendee Verification Time|datetime| | | | |
|`CommunicationChannel`|Communication Channel|picklist| |255| | |
|`ContextId`|Context ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Duration`|Duration|string| |4000| | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`Id`|Engagement Interaction ID|id| |18| | |
|`InitiatingAttendeeId`|InitiatingAttendee ID|reference| |18| | |
|`IsAttendeeAuthenticated`|Is Attendee Authenticated|boolean| | | | |
|`IsAttendeeVerified`|Is Attendee Verified|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MappedState`|Mapped State|picklist| |40| | |
|`Name`|Name|string| |30| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PhoneNumber`|Phone Number|phone| |40| | |
|`Reason`|Reason|string| |765| | |
|`Sentiment`|Sentiment|picklist| |255| | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`Status`|Status|picklist| |100| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Type`|Type|picklist| |255| | |

## EngagementInteractionFeed

Feed tracking for EngagementInteraction.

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

## EngagementInteractionHistory

History for tracked fields of EngagementInteraction.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EngagementInteractionId`|Engagement Interaction ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Engagement Interaction History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## EngagementInteractionShare

Sharing for EngagementInteraction.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*Share](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`EngagementInteractionAccessLevel`|Engagement Interaction Access|picklist| |40| | |
|`EngagementInteractionId`|Engagement Interaction ID|reference| |18| | |
|`Id`|Engagement Interaction Share ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`RowCause`|Row Cause|picklist| |40| | |
|`UserOrGroupId`|User/Group ID|reference| |18| | |

