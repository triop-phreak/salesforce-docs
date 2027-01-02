---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24d90ad2d3b2d7085d75e79ac3ccc177d8431a3ac6baa8c44570f8313af692b9
title: CoverageBenefitItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-coveragebenefititem.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-coveragebenefititem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6424b75dc59b11adc8499e8784d5957694450b1789bcddc909205937092a3f3
products:
  - Salesforce Platform
---

# CoverageBenefitItem

Specific service covered by the insurance plan. This object is available in API version 53.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see CoverageBenefitItem in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitCategory`|Benefit Category|string| |64| | |
|`CodeSetServiceTypeId`|Code Set ID|reference| |18| | |
|`CoverageBenefitId`|Coverage Benefit ID|reference| |18| | |
|`CoverageLevel`|Coverage Level|string| |64| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DoesDeductibleApply`|Deductible Applies|boolean| | | | |
|`Id`|Coverage Benefit Item ID|id| |18| | |
|`InNetworkCoverage`|In-Network Coverage|textarea| |32000| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsInPlanNetwork`|In-Plan Network|boolean| | | | |
|`IsPreauthorizationRequired`|Requires Preauthorization|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`MemberId`|Account ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`Notes`|Notes|textarea| |32000| | |
|`OutofNetworkCoverage`|Out-of-Network Coverage|textarea| |32000| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ServiceType`|Service Type|string| |64| | |
|`ServiceTypeCode`|Service Type Code|string| |64| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TimePeriod`|Time Period|string| |64| | |

## CoverageBenefitItemFeed

Feed tracking for CoverageBenefitItem.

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

## CoverageBenefitItemHistory

History for tracked fields of CoverageBenefitItem.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CoverageBenefitItemId`|Coverage Benefit Item ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Coverage Benefit Item History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## CoverageBenefitItemShare

Sharing for CoverageBenefitItem.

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

