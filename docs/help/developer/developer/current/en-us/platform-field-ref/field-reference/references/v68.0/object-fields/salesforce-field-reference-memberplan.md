---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7fcd21d53c4279359865f43c899c8f40bff8289e23c9f09fb9a9c7a723730e62
title: MemberPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-memberplan.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-memberplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: baddefdc63011302db769a6398f0a4f26734d89bacacd3c22e2183cf2550c310
products:
  - Salesforce Platform
---

# MemberPlan

Represents details about the insurance coverage for a member or subscriber.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see MemberPlan in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`Affiliation`|Affiliation|string| |64| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EffectiveFrom`|Effective From|date| | | | |
|`EffectiveTo`|Effective To|date| | | | |
|`ExternalIdentifier`|External Identifier|string| |255| | |
|`GroupNumber`|Group Number|string| |64| | |
|`Id`|Member Plan ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IssuerNumber`|Issuer Number|string| |64| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastVerification`|Last Verification|date| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MemberId`|Account ID|reference| |18| | |
|`MemberNumber`|Member Number|string| |64| | |
|`Name`|Name|string| |255| | |
|`Notes`|Notes|textarea| |32000| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PayerId`|Account ID|reference| |18| | |
|`PayerNetworkId`|Healthcare Payer Network ID|reference| |18| | |
|`PlanId`|Plan ID|reference| |18| | |
|`PrimaryCarePhysician`|Primary Care Physician|string| |255| | |
|`PrimarySecondaryTertiary`|Primary/Secondary/Tertiary|picklist| |40| | |
|`PriorityOrder`|Priority Order|int|9| | | |
|`RelationshipToSubscriber`|Relationship to Subscriber|picklist| |40| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`Status`|Status|picklist| |40| | |
|`SubscriberId`|Account ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`VerificationStatus`|Verification Status|picklist| |40| | |

## MemberPlanFeed

Feed tracking for MemberPlan.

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

## MemberPlanHistory

History for tracked fields of MemberPlan.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Member Plan History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`MemberPlanId`|Member Plan ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## MemberPlanShare

Sharing for MemberPlan.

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

