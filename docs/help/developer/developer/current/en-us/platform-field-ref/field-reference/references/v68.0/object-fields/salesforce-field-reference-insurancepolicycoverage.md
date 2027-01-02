---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b69bfa122e6d3204ac8b80c81ae8ab24b35db4d69d18614463091beba7e9c38
title: InsurancePolicyCoverage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancepolicycoverage.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancepolicycoverage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08eefa6449b8b49909511d495bac3f3dcf4d51fb4ff12d1d37c2a47336a3a70e
products:
  - Salesforce Platform
---

# InsurancePolicyCoverage

A junction object that associates the InsurancePolicy object with the ProductCoverage object.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsurancePolicyCoverage in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BenefitPaymentFrequency`|Benefit Payment Frequency|picklist| |40| | |
|`BillingTreatmentId`|Billing Treatment ID|reference| |18| | |
|`Category`|Category|picklist| |40| | |
|`CategoryCode`|Category Code|string| |255| | |
|`CategoryGroup`|Category Group|picklist| |40| | |
|`CategoryGroupType`|Category Group Type|picklist| |40| | |
|`CommissionPercent`|Commission Percent|percent| | |3|0|
|`ContractGroupPlanId`|Contract Group Plan ID|reference| |18| | |
|`CoverageCode`|Coverage Code|string| |255| | |
|`CoverageName`|Coverage Name|string| |255| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeathBenefitOptionType`|Death Benefit Option Type|picklist| |40| | |
|`DeductibleAmount`|Deductible Amount|currency| | |18|2|
|`Description`|Description|textarea| |32000| | |
|`Discount`|Discount|currency| | |18|2|
|`EffectiveDate`|Effective Date|datetime| | | | |
|`EffectiveFromDate`|Effective From Date|date| | | | |
|`EffectiveToDate`|Effective To Date|date| | | | |
|`EmployeeContribution`|Employee Contribution|currency| | |18|2|
|`EmployerContribution`|Employer Contribution|currency| | |18|2|
|`ExpectedRevenueAmount`|Expected Revenue Amount|currency| | |18|2|
|`ExpirationDate`|Expiration Date|datetime| | | | |
|`Id`|Insurance Policy Coverage ID|id| |18| | |
|`IncomeOptionType`|Income Option Type|picklist| |40| | |
|`InsurancePolicyAssetId`|Insurance Policy Asset ID|reference| |18| | |
|`InsurancePolicyId`|Insurance Policy ID|reference| |18| | |
|`InsurancePolicyParticipantId`|Insurance Policy Participant ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LimitAmount`|Limit Amount|currency| | |18|2|
|`LimitDate`|Limit Date|date| | | | |
|`LimitPercentage`|Limit Percentage|percent| | |3|0|
|`LimitRange`|Limit Range|picklist| |40| | |
|`Name`|Name|string| |255| | |
|`OriginalCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`ParentCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`PremiumAmount`|Premium Amount|currency| | |18|2|
|`PriorCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`ProductSellingModelId`|Product Selling Model ID|reference| |18| | |
|`SourceCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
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

## InsurancePolicyCoverageFeed

Feed tracking for InsurancePolicyCoverage.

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

## InsurancePolicyCoverageHistory

History for tracked fields of InsurancePolicyCoverage.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Policy Coverage History ID|id| |18| | |
|`InsurancePolicyCoverageId`|Insurance Policy Coverage ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

