---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9dd01f8c4e1ccf6f2f3b0236392e4b756c5b57a38f1f0ae35a118215ae1e0b43
title: InsurancePolicyAsset
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancepolicyasset.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancepolicyasset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 346afd33816ead0ed0655e3ccaf381368da460901b77e194c35119312474754e
products:
  - Salesforce Platform
---

# InsurancePolicyAsset

Represents the customer property insured through the insurance policy.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsurancePolicyAsset in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AssetCode`|Asset Code|string| |255| | |
|`AssetName`|Asset Name|string| |255| | |
|`BillingTreatmentId`|Billing Treatment ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CustomerPropertyId`|Customer Property ID|reference| |18| | |
|`EffectiveFromDate`|Effective From Date|date| | | | |
|`EffectiveToDate`|Effective To Date|date| | | | |
|`Id`|Insurance Policy Asset ID|id| |18| | |
|`InsurancePolicyId`|Insurance Policy ID|reference| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OriginalAssetId`|Insurance Policy Asset ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PrimaryPolicyParticipantId`|Insurance Policy Participant ID|reference| |18| | |
|`PriorAssetId`|Insurance Policy Asset ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`RelatedInsurancePolicyAssetId`|Insurance Policy Asset ID|reference| |18| | |
|`SourceAssetId`|Insurance Policy Asset ID|reference| |18| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`StandardCommissionAmount`|Standard Commission|currency| | |18|2|
|`StandardFeeAmount`|Standard Fee|currency| | |18|2|
|`StandardPremiumAmount`|Standard Premium|currency| | |18|2|
|`StandardTaxAmount`|Standard Tax|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TermCommissionAmount`|Term Commission|currency| | |18|2|
|`TermFeeAmount`|Term Fee|currency| | |18|2|
|`TermPremiumAmount`|Term Premium|currency| | |18|2|
|`TermTaxAmount`|Term Tax|currency| | |18|2|
|`TotalStandardAmount`|Total Standard Amount|currency| | |18|2|
|`TotalTermAmount`|Total Term Amount|currency| | |18|2|

## InsurancePolicyAssetFeed

Feed tracking for InsurancePolicyAsset.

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
|`ParentId`|Parent ID|reference| |18| | |
|`RelatedRecordId`|Related Record ID|reference| |18| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`Title`|Title|string| |255| | |
|`Type`|Feed Item Type|picklist| |40| | |

## InsurancePolicyAssetHistory

History for tracked fields of InsurancePolicyAsset.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Policy Asset History ID|id| |18| | |
|`InsurancePolicyAssetId`|Insurance Policy Asset ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## InsurancePolicyAssetShare

Sharing for InsurancePolicyAsset.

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

