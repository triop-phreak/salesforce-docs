---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 252d97ef8443a6bf5364688591f8e37f9a8e7018b0b02b7469cf0b0db5272d53
title: EngagementAttendee
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-engagementattendee.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-engagementattendee.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df51ef7139e1b1c4c1049ac358355bd56c16c6dd1c249a3b3d5916d1e582ddc7
products:
  - Salesforce Platform
---

# EngagementAttendee

Represents information about an attendee of an engagement. For example, when a customer initiates an engagement interaction by calling a service representative to inquire about an insurance claim, this object stores information about the customer and the service representative. This object is available in API version 55.0 and later

This guide only lists certain information for each object. For more information, including descriptions of the fields, see EngagementAttendee in the *Agentforce Health Developer Guide*, *Industries Common Resources Developer Guide*, and *Manufacturing Cloud Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EndDateTime`|End Date Time|datetime| | | | |
|`EngagementId`|Engagement ID|reference| |18| | |
|`ExternalAttendeeId`|External Attendee ID|reference| |18| | |
|`Id`|Engagement Attendee ID|id| |18| | |
|`InternalAttendeeId`|Internal Attendee ID|reference| |18| | |
|`IsAuthenticated`|Is Authenticated|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsVerified`|Is Verified|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |30| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`Role`|Role|picklist| |255| | |
|`StartDateTime`|Start Date Time|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VerificationTime`|Verification Time|datetime| | | | |

## EngagementAttendeeFeed

Feed tracking for EngagementAttendee.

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

## EngagementAttendeeHistory

History for tracked fields of EngagementAttendee.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`EngagementAttendeeId`|Engagement Attendee ID|reference| |18| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Engagement Attendee History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

