---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 356f8a92a5bb8567b32d081238b044b2efe9a52320f534fd737dc808f47d5ede
title: InsurancePolicy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-insurancepolicy.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-insurancepolicy.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae72d5c554c23a711aa598f6537af9b630a2b3ad6a2db85509494488d993f4c4
products:
  - Salesforce Platform
---

# InsurancePolicy

Represents a type of insurance policy. This object is available in API version 59.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see InsurancePolicy in the *Agentforce Health Developer Guide*, *Developer Guide*, and *Public Sector Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`ActualRenewalDate`|Actual Renewal Date|date| | | | |
|`AuditTerm`|Audit Term|picklist| |40| | |
|`BillingCarrierAccountId`|Account ID|reference| |18| | |
|`BillingType`|Billing Type|picklist| |40| | |
|`CancellationDate`|Cancellation Date|datetime| | | | |
|`CancellationEffectiveDate`|Cancellation Effective Date|date| | | | |
|`CancellationReason`|Cancellation Reason|textarea| |32000| | |
|`CancellationReasonType`|Cancellation Reason Type|picklist| |40| | |
|`CashSurrenderValue`|Cash Surrender Value|currency| | |18|2|
|`ChangeSubtype`|Change Subtype|picklist| |40| | |
|`ChangeType`|Change Type|picklist| |40| | |
|`CommissionFrequency`|Commission Frequency|picklist| |40| | |
|`CommissionPercent`|Commission Percent|percent| | |3|0|
|`ContractGroupPlanId`|Contract Group Plan ID|reference| |18| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentDueAmount`|Current Due Amount|currency| | |18|2|
|`DateRenewed`|Date Renewed|datetime| | | | |
|`Discount`|Discount|double| | |18|0|
|`EffectiveDate`|Effective Date|datetime| | | | |
|`EffectiveFromDate`|Effective From Date|date| | | | |
|`EffectiveToDate`|Effective To Date|date| | | | |
|`EmployeeContribution`|Employee Contribution|currency| | |18|2|
|`EmployerContribution`|Employer Contribution|currency| | |18|2|
|`ExpectedRevenueAmount`|Expected Revenue Amount|currency| | |18|2|
|`ExpirationDate`|Expiration Date|datetime| | | | |
|`FinalRenewalDate`|Final Renewal Date|datetime| | | | |
|`FundingType`|Funding Type|picklist| |40| | |
|`GrossWrittenPremium`|Gross Written Premium|currency| | |18|2|
|`HasAnyAutoCoverage`|Has Any Auto coverage|boolean| | | | |
|`Id`|Insurance Policy ID|id| |18| | |
|`IntermediaryAccountId`|Account ID|reference| |18| | |
|`IsActive`|Active|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLoanEligibile`|Eligible for loan|boolean| | | | |
|`IsPolicyEditLocked`|Policy Edit Locked|boolean| | | | |
|`IsRenewedPolicy`|Renewed Policy|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LineOfBusiness`|Line of Business|picklist| |40| | |
|`LineOfCoverage`|Line of Coverage|picklist| |40| | |
|`Name`|Policy Number|string| |255| | |
|`NameInsuredId`|Account ID|reference| |18| | |
|`OriginalEffectiveDate`|Original Effective Date|datetime| | | | |
|`OriginalEffectiveFromDate`|Original Effective From Date|date| | | | |
|`OriginalEffectiveToDate`|Original Effective To Date|date| | | | |
|`OriginalExpirationDate`|Original Expiration Date|datetime| | | | |
|`OriginalPolicyId`|Insurance Policy ID|reference| |18| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PaidToDate`|Paid To Date|date| | | | |
|`ParentPolicyId`|Insurance Policy ID|reference| |18| | |
|`PastDueAmount`|Past Due Amount|currency| | |18|2|
|`PaymentDueDate`|Payment Due Date|datetime| | | | |
|`PlanTier`|Plan Tier|picklist| |40| | |
|`PlanType`|Plan Type|picklist| |40| | |
|`PlannedRenewalDate`|Planned Renewal Date|date| | | | |
|`PolicyCode`|Policy Code|string| |255| | |
|`PolicyDescription`|Policy Description|textarea| |32000| | |
|`PolicyName`|Policy Name|string| |255| | |
|`PolicyStage`|Policy Stage|picklist| |255| | |
|`PolicyTerm`|Policy Term|picklist| |40| | |
|`PolicyType`|Policy Type|picklist| |40| | |
|`PremiumAmount`|Premium Amount|currency| | |18|2|
|`PremiumCalculationMethod`|Premium Calculation Method|picklist| |40| | |
|`PremiumFrequency`|Premium Frequency|picklist| |40| | |
|`PremiumPaymentType`|Premium Payment Type|picklist| |40| | |
|`PreviousPremium`|Previous Premium|currency| | |18|2|
|`PreviousRenewalDate`|Previous Renewal Date|datetime| | | | |
|`PriorPolicyId`|Insurance Policy ID|reference| |18| | |
|`ProducerId`|Producer ID|reference| |18| | |
|`ProductId`|Product ID|reference| |18| | |
|`RatingDate`|Rating Date|date| | | | |
|`ReferencePolicyNumber`|Reference Policy Number|string| |255| | |
|`RenewalChannel`|Renewal Channel|picklist| |40| | |
|`RenewalDate`|Renewal Date|datetime| | | | |
|`RenewedFromPolicyId`|Insurance Policy ID|reference| |18| | |
|`SaleDate`|Sale Date|datetime| | | | |
|`ServicingOffice`|Servicing Office|address| | | | |
|`ServicingOfficeCity`|Servicing Office City|string| |40| | |
|`ServicingOfficeCountry`|Servicing Office Country|string| |80| | |
|`ServicingOfficeGeocodeAccuracy`|Servicing Office Geocode Accuracy|picklist| |40| | |
|`ServicingOfficeLatitude`|Servicing Office Latitude|double| | |18|15|
|`ServicingOfficeLongitude`|Servicing Office Longitude|double| | |18|15|
|`ServicingOfficePostalCode`|Servicing Office Postal Code|string| |20| | |
|`ServicingOfficeState`|Servicing Office State|string| |80| | |
|`ServicingOfficeStreet`|Servicing Office Street|textarea| |255| | |
|`SourceOpportunityId`|Opportunity ID|reference| |18| | |
|`SourcePolicyId`|Insurance Policy ID|reference| |18| | |
|`SourceSystem`|Source System|string| |255| | |
|`SourceSystemIdentifier`|Source System Identifier|string| |255| | |
|`StandardCommissionAmount`|Standard Commission|currency| | |18|2|
|`StandardFeeAmount`|Standard Fee|currency| | |18|2|
|`StandardPremiumAmount`|Standard Premium|currency| | |18|2|
|`StandardTaxAmount`|Standard Tax|currency| | |18|2|
|`Status`|Status|picklist| |40| | |
|`Substatus`|Substatus|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TaxesSurcharges`|Taxes and Surcharges|currency| | |18|2|
|`TermCommissionAmount`|Term Commission|currency| | |18|2|
|`TermFeeAmount`|Term Fee|currency| | |18|2|
|`TermPremiumAmount`|Term Premium|currency| | |18|2|
|`TermTaxAmount`|Term Tax|currency| | |18|2|
|`TotalCommissionAmount`|Total Commission Amount|currency| | |18|2|
|`TotalStandardAmount`|Total Standard Amount|currency| | |18|2|
|`TotalSumInsured`|Sum Insured|currency| | |18|2|
|`TotalTermFeeAmount`|Total Term Fee Amount|currency| | |18|2|
|`TotalTermPremiumAmount`|Total Term Premium Amount|currency| | |18|2|
|`TotalTermTaxAmount`|Total Term Tax Amount|currency| | |18|2|
|`UnderwritingEntityId`|Legal Entity ID|reference| |18| | |
|`UniversalPolicyNumber`|Universal Policy Number|string| |255| | |
|`WritingCarrierAccountId`|Account ID|reference| |18| | |

## InsurancePolicyFeed

Feed tracking for InsurancePolicy.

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

## InsurancePolicyHistory

History for tracked fields of InsurancePolicy.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Insurance Policy History ID|id| |18| | |
|`InsurancePolicyId`|Insurance Policy ID|reference| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## InsurancePolicyShare

Sharing for InsurancePolicy.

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

