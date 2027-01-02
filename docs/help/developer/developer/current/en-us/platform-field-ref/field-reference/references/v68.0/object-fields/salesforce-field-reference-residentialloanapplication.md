---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5051ab05b0ce4c55d2560d703b5222d0764ff2622ba94cf68ddf89e34bc7a5cb
title: ResidentialLoanApplication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-residentialloanapplication.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-residentialloanapplication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0db2d7e22db1532185944a3f037fd19236e351439321a73de88ce039b25575f6
products:
  - Salesforce Platform
---

# ResidentialLoanApplication

Represents details about a loan application from the lender. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see ResidentialLoanApplication in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountId`|Account ID|reference| |18| | |
|`AmortizationTerm`|Loan Duration in Months|double| | |18|0|
|`AmortizationType`|Amortization Type|picklist| |40| | |
|`ApplicationExtIdentifier`|External Application ID|string| |255| | |
|`BalloonTermMonths`|Balloon Term Months|double| | |18|0|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`EstateHoldType`|Lender's Lien Type|picklist| |40| | |
|`HasOtherLoanFeature`|Other Loan Feature|boolean| | | | |
|`HasPrepaymentPenalty`|Penalty for Prepayment|boolean| | | | |
|`Id`|Residential Loan Application ID|id| |18| | |
|`ImprovementCost`|Cost of Construction or Improvement|currency| | |18|2|
|`InitialBuydownRate`|Initial Buydown Rate|double| | |18|3|
|`IntOnlyTermMonthCount`|Interest-Only Term Months|double| | |18|0|
|`InterestRate`|Interest Rate|double| | |18|3|
|`IsBalloon`|Balloon|boolean| | | | |
|`IsBorrowerCommPropState`|Borrower Lives in Community Property State|boolean| | | | |
|`IsConstructionConversion`|Construction-Conversion or Construction-to-Permanent|boolean| | | | |
|`IsContractConversion`|Conversion of Contract for Deed or Land Contract|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsEnergyRelImprovement`|Energy-Related Improvement|boolean| | | | |
|`IsInterestOnly`|Interest Only|boolean| | | | |
|`IsNegativeAmortization`|Allows Negative Amortization|boolean| | | | |
|`IsPropertyCommPropState`|Property in Community Property State|boolean| | | | |
|`IsRenovation`|Renovation|boolean| | | | |
|`IsSingleClosing`|Single Closing|boolean| | | | |
|`IsSubjectToPriorityLien`|Subject to Priority Lien|boolean| | | | |
|`IsTempIntRateBuydown`|Temporary Interest Rate Buydown|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LeaseHoldExpirationDate`|Leasehold Expiration|datetime| | | | |
|`LoanPurpose`|Loan Purpose|picklist| |255| | |
|`LotAcquiredDate`|Date Acquired|datetime| | | | |
|`LotOriginalCost`|Original Cost|currency| | |18|2|
|`MonthsBeforeFirstAdj`|Initial Period Prior to First Adjustment in months|double| | |18|0|
|`MonthsBetweenAdjustments`|Subsequent Adjustment Period in months|double| | |18|0|
|`MortgageLienType`|Mortgage Lien Type|picklist| |40| | |
|`MortgageProgramType`|Mortgage Program Type|picklist| |255| | |
|`Name`|Name|string| |255| | |
|`NativeLandTenure`|Indian Country Land Tenure|picklist| |40| | |
|`OpportunityId`|Opportunity ID|reference| |18| | |
|`OtherAmortizationType`|Other Amortization Type Description|string| |255| | |
|`OtherLoanFeature`|Other Loan Feature Description|string| |255| | |
|`OtherLoanPurpose`|Other Loan Purpose|string| |255| | |
|`OtherMortgageProgramType`|Other Mortgage Program Type Description|string| |255| | |
|`OtherRefinanceProgType`|Other Refinance Program Type|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PrepayPenaltyTermMonth`|Prepayment Penalty Term Months|double| | |18|0|
|`ProjectType`|Project Type|picklist| |40| | |
|`RefinanceProgramType`|Refinance Program Type|picklist| |40| | |
|`RefinanceType`|Refinance Type|picklist| |40| | |
|`Status`|Application Status|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TitleType`|Title Hold Method|picklist| |40| | |
|`TotalFinLiabilityMonthlyAmt`|Total Monthly Financial Liabilities|currency| | |18|2|
|`TotalFinancialAssetAmount`|Total Financial Assets|currency| | |18|2|
|`TotalOtherAssetAmount`|Total Other Assets|currency| | |18|2|
|`TotalOtherFinLiabilityMonthlyAmt`|Total Monthly Other Liabilities|currency| | |18|2|
|`TrustTitleType`|Title Held in Trust|picklist| |40| | |

## ResidentialLoanApplicationFeed

Feed tracking for ResidentialLoanApplication.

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

## ResidentialLoanApplicationHistory

History for tracked fields of ResidentialLoanApplication.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Residential Loan Application History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |
|`ResidentialLoanApplicationId`|Residential Loan Application ID|reference| |18| | |

## ResidentialLoanApplicationShare

Sharing for ResidentialLoanApplication.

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

