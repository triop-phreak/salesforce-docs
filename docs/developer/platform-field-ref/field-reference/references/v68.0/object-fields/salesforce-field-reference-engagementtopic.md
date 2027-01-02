---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d4b8a54c8e9ee7553e2d4ccee98fcb5d8f704ca0f66b4211e5efc207a8d09c8
title: EngagementTopic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-engagementtopic.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-engagementtopic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04e73115dce16b53713712a52519554ac57455b1434ff9e0c5b3197ced763ceb
products:
  - Salesforce Platform
---

# EngagementTopic

Represents information about the topics discussed by a customer and other attendees during an engagement. For example, when a customer initiates an engagement interaction by calling a service representative to inquire about an insurance claim, the topic of the engagement is Claim. This object is available in API version 55.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see EngagementTopic in the *Agentforce Health Developer Guide*, *Industries Common Resources Developer Guide*, and *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EngagementId`|Engagement ID|reference| |18| | |
|`Id`|Engagement Topic ID|id| |18| | |
|`InteractionSummary`|Interaction Summary|string| |765| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ParentTopicId`|Engagement Topic ID|reference| |18| | |
|`ProcessFailureReason`|Process Failure Reason|picklist| |255| | |
|`ProcessName`|Process Name|string| |255| | |
|`ProcessStatus`|Process Status|picklist| |255| | |
|`ProcessType`|Process Type|picklist| |40| | |
|`RelatedPersonId`|RelatedPerson ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TopicId`|Topic ID|reference| |18| | |

## EngagementTopicFeed

Feed tracking for EngagementTopic.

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

## EngagementTopicHistory

History for tracked fields of EngagementTopic.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EngagementTopicId`|Engagement Topic ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Engagement Topic History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

