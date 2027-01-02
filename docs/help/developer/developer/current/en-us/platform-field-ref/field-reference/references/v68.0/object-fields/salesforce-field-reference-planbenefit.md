---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 312e643c5d922403f02daa0a7c07d20b8085b3a710ad88e00d4cc1f022293022
title: PlanBenefit
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-planbenefit.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-planbenefit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8abaf62f71566245afc0749173a2694929cc80a564c5e8efb9c2111637392aaa
products:
  - Salesforce Platform
---

# PlanBenefit

Represents the standard benefits available under a plan that the purchaser offers to their members.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see PlanBenefit in the *Agentforce Health Developer Guide* and *Agentforce Life Sciences Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitNotes`|Benefit Notes|textarea| |32000| | |
|`CoinsuranceNotes`|Coinsurance Notes|textarea| |32000| | |
|`CopayNotes`|Copay Notes|textarea| |32000| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeductibleNotes`|Deductible Notes|textarea| |32000| | |
|`DocumentLocation`|Document Location|string| |255| | |
|`EffectiveDate`|Effective Date|date| | | | |
|`EffectiveFrom`|Effective From|date| | | | |
|`EffectiveTo`|Effective To|date| | | | |
|`EmergencyDepartmentCopay`|Emergency Department Copay|currency| | |18|2|
|`FamilyInNetworkDeductible`|Family In-Network Deductible|currency| | |18|2|
|`FamilyInNetworkOutofPocket`|Family In-Network Out-of-Pocket|currency| | |18|2|
|`FamilyOutofNetworkDeductible`|Family Out-of-Network Deductible|currency| | |18|2|
|`FamilyOutofNetworkOutofPocket`|Family Out-of-Network Out-of-Pocket|currency| | |18|2|
|`Id`|Plan Benefit ID|id| |18| | |
|`InNetworkCoinsuranceAmount`|In-Network Coinsurance (Amount)|double| | |18|0|
|`InNetworkCoinsurancePercentage`|In-Network Coinsurance (Percentage)|double| | |18|0|
|`InNetworkLifetimeMaximum`|In-Network Lifetime Maximum|currency| | |18|2|
|`IndividualInNetworkDeductible`|Individual In-Network Deductible|currency| | |18|2|
|`IndividualInNetworkOutofPocket`|Individual In-Network Out-of-Pocket|currency| | |18|2|
|`IndividualOutofNetworkDeductible`|Individual Out-of-Network Deductible|currency| | |18|2|
|`IndividualOutofNetworkOutofPocket`|Individual Out-of-Network Out-of-Pocket|currency| | |18|2|
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LifetimeMaximumNotes`|Lifetime Maximum Notes|textarea| |32000| | |
|`Name`|Name|string| |255| | |
|`OutofNetworkCoinsuranceAmount`|Out-of-Network Coinsurance (Amount)|double| | |18|0|
|`OutofNetworkCoinsurancePercentage`|Out-of-Network Coinsurance (Percentage)|double| | |18|0|
|`OutofNetworkLifetimeMaximum`|Out-of-Network Lifetime Maximum|currency| | |18|2|
|`OutofPocketNotes`|Out-of-Pocket Notes|textarea| |32000| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PrimaryCareCopay`|Primary Care Copay|currency| | |18|2|
|`PurchaserPlanId`|Purchaser Plan ID|reference| |18| | |
|`SourceSystem`|Source System|string| |64| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SourceSystemModified`|Source System Modified|datetime| | | | |
|`SpecialistCopay`|Specialist Copay|currency| | |18|2|
|`Status`|Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UrgentCareCopay`|Urgent Care Copay|currency| | |18|2|

## PlanBenefitFeed

Feed tracking for PlanBenefit.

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

## PlanBenefitHistory

History for tracked fields of PlanBenefit.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Plan Benefit History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`PlanBenefitId`|Plan Benefit ID|reference| |18| | |

## PlanBenefitShare

Sharing for PlanBenefit.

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

