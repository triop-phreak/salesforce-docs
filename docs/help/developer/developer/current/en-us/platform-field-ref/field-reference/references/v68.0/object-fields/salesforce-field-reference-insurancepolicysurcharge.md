---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2105dad14d8bc2822e173b09b72b350de9b00af8c292496e67ca6223d00aa812
title: InsurancePolicySurcharge
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancepolicysurcharge.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancepolicysurcharge.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9dcbacccdc65dd5a9bae0af10910c4549f5da25d4d1e71672500b8f3574e0dd
products:
  - Salesforce Platform
---

# InsurancePolicySurcharge

Represents the charges calculated for an insurance policy and its related assets, coverages, and participants in a region. This object is available in API version 51.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsurancePolicySurcharge in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ApplicableObjectType`|Surcharged Item|picklist| |255| | |
|`BillingTreatmentId`|Billing Treatment ID|reference| |18| | |
|`ConstraintModelDeveloperName`|Constraint Model Developer Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`Id`|Insurance Policy Surcharge ID|id| |18| | |
|`InsurancePolicyAssetId`|Insurance Policy Asset ID|reference| |18| | |
|`InsurancePolicyCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`InsurancePolicyId`|Insurance Policy ID|reference| |18| | |
|`InsurancePolicyParticipantId`|Insurance Policy Participant ID|reference| |18| | |
|`InsurancePolicyTransactionId`|Insurance Policy Transaction ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsProrationAllowed`|Proration Allowed|boolean| | | | |
|`IsRefundAllowed`|Refund Allowed|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`Name`|Name|string| |255| | |
|`OriginalSurchargeId`|Insurance Policy Surcharge ID|reference| |18| | |
|`ParentSurchargeId`|Insurance Policy Surcharge ID|reference| |18| | |
|`PriorSurchargeId`|Insurance Policy Surcharge ID|reference| |18| | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`SourceSurchargeId`|Insurance Policy Surcharge ID|reference| |18| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`SurchargeAmount`|Surcharge Amount|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxTreatmentId`|Tax Treatment ID|reference| |18| | |
|`TermSurchargeAmount`|Term Surcharge Amount|currency| | |18|2|
|`Type`|Type|picklist| |255| | |

## InsurancePolicySurchargeFeed

Feed tracking for InsurancePolicySurcharge.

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

## InsurancePolicySurchargeHistory

History for tracked fields of InsurancePolicySurcharge.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Policy Surcharge History ID|id| |18| | |
|`InsurancePolicySurchargeId`|Insurance Policy Surcharge ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

