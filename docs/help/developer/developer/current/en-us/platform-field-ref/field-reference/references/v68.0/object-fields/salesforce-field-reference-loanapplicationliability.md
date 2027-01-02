---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3828a6a3b9b1f250835c51ce2a94aab16da2037f9ea0e5ab044a7168f1cc208d
title: LoanApplicationLiability
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loanapplicationliability.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loanapplicationliability.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 664ae3c138d44095e2f606bbaecdbab17e2942daa5e0f29fdc375c5ee9c08b10
products:
  - Salesforce Platform
---

# LoanApplicationLiability

Represents details about the borrower and co-borrower current liabilities. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoanApplicationLiability in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`AccountNumber`|Account Number|string| |255| | |
|`AccountType`|Account Type|picklist| |40| | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditLimitAmount`|Credit Limit|currency| | |18|2|
|`CreditorName`|Creditor Name|string| |255| | |
|`Id`|Loan Application Liability ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsJointLiability`|Joint Liability|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LiabilityClass`|Liability Class|picklist| |40| | |
|`LiabilityExtIdentifier`|Loan Application Liability External ID|string| |255| | |
|`LoanApplicationAssetId`|Loan Application Asset ID|reference| |18| | |
|`LoanApplicationId`|Residential Loan Application ID|reference| |18| | |
|`LoanType`|Real Estate Loan Type|picklist| |40| | |
|`MonthlyPaymentAmount`|Monthly Payment|currency| | |18|2|
|`Name`|Name|string| |255| | |
|`OtherLiabilityType`|Other Liability or Expense Type|picklist| |40| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`ShouldBePaidInFull`|Paid in Full|boolean| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`UnpaidBalanceAmount`|Unpaid Balance|currency| | |18|2|

## LoanApplicationLiabilityFeed

Feed tracking for LoanApplicationLiability.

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

## LoanApplicationLiabilityHistory

History for tracked fields of LoanApplicationLiability.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loan Application Liability History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoanApplicationLiabilityId`|Loan Application Liability ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## LoanApplicationLiabilityShare

Sharing for LoanApplicationLiability.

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

