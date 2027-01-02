---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33911e804c237b9898bda135d34b8440f26e09f2371a38d5f7f2cbdb74d08e18
title: PlanBenefitItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-planbenefititem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-planbenefititem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3741c39e575456d6c1af51adbd49216110dc43bc475994c764fe7b593cb4afcc
products:
  - Salesforce Platform
---

# PlanBenefitItem

Represents the details of a benefit available under a purchaser’s plan that is offered to their members.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PlanBenefitItem in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitCategory`|Benefit Category|string| |255| | |
|`CoverageLevel`|Coverage Level|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Plan Benefit Item ID|id| |18| | |
|`InNetworkCoverage`|In-Network Coverage|currency| | |18|2|
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInPlanNetwork`|In-Plan Network|boolean| | | | |
|`ItemCodeId`|Item Code ID|reference| |18| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`Notes`|Notes|textarea| |32000| | |
|`OutofNetworkCoverage`|Out-of-Network Coverage|currency| | |18|2|
|`OwnerId`|Owner ID|reference| |18| | |
|`PauthRequirementEndDate`|Preauthorization Requirement End Date|datetime| | | | |
|`PauthRequirementStartDate`|Preauthorization Requirement Start Date|datetime| | | | |
|`PlanBenefitId`|Plan Benefit ID|reference| |18| | |
|`PreauthorizationTypeCodeId`|Code Set ID|reference| |18| | |
|`ServiceType`|Service Type|string| |64| | |
|`ServiceTypeCode`|Service Type Code|string| |64| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimePeriod`|Time Period|string| |32| | |

## PlanBenefitItemFeed

Feed tracking for PlanBenefitItem.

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

## PlanBenefitItemHistory

History for tracked fields of PlanBenefitItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Plan Benefit Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PlanBenefitItemId`|Plan Benefit Item ID|reference| |18| | |

## PlanBenefitItemShare

Sharing for PlanBenefitItem.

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

