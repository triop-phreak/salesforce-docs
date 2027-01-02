---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7b2cf5f7ffddc9150ce07fa3cf8ee63d072208b84406d9ad0dd61e4a1b9210b
title: LoanApplicationFinancial
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loanapplicationfinancial.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loanapplicationfinancial.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc27720fa046256464f227132d0e339079428a3dd5427e3715bbf14e19819083
products:
  - Salesforce Platform
---

# LoanApplicationFinancial

Represents transaction details for a loan application. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoanApplicationFinancial in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BorrowerClosingCostAmt`|Borrower Closing Costs|currency| | |18|2|
|`CashFromOrToBorrowerAmt`|Cash To or From Borrower|currency| | |18|2|
|`CounselingAgencyName`|Housing Counseling Provider Name|string| |255| | |
|`CounselingAgencyProvName`|Housing Counseling Provider Name|string| |255| | |
|`CounselingComplBorrName`|Borrowers Who Completed Counseling|string| |255| | |
|`CounselingCompletionDate`|Housing Counseling Completion Date|datetime| | | | |
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CreditFromSeller`|Closing Costs Paid by Seller|currency| | |18|2|
|`DiscountPointCostAmount`|Cost of Discount Points Purchased by Borrower|currency| | |18|2|
|`EdCompletedBorrowerName`|Borrowers Who Completed Homeownership Education|string| |255| | |
|`EstFirstMortgagePmtAmt`|Proposed Monthly First Mortgage Payment|currency| | |18|2|
|`EstHomeownersInsPmtAmt`|Proposed Monthly Homeowners Insurance Payment|currency| | |18|2|
|`EstMortgageInsPmtAmt`|Proposed Monthly Mortgage Insurance Payment|currency| | |18|2|
|`EstOtherDuesPaymentAmt`|Proposed Monthly Dues Payment|currency| | |18|2|
|`EstOtherPaymentAmt`|Proposed Other Monthly Payment|currency| | |18|2|
|`EstPropertyTaxesPmtAmt`|Proposed Monthly Property Tax Payment|currency| | |18|2|
|`EstSubordinateLienPmtAmt`|Proposed Monthly Subordinate Liens Payment|currency| | |18|2|
|`EstSuppPropertyInsPmtAmt`|Proposed Monthly Supplemental Property Insurance Payment|currency| | |18|2|
|`FinancedMortgageInsAmt`|Total Financed Mortgage Insurance|currency| | |18|2|
|`FinancialExtIdentifier`|Loan Application Financial External ID|string| |255| | |
|`HasCompletedCounseling`|Housing Counseling|boolean| | | | |
|`HasHoEducation`|Homeowner Education|boolean| | | | |
|`HoEducationCompletedDate`|Homeownership Education Completion Date|datetime| | | | |
|`HoEducationFormat`|Homeownership Education Format|picklist| |40| | |
|`HousingCounselingFormat`|Housing Counseling Format|picklist| |40| | |
|`HudApprAgencyIdentifier`|Housing Counseling Agency ID|string| |255| | |
|`HudApprovedProvIdentifier`|Housing Counseling Agency ID|string| |255| | |
|`Id`|Loan Application Financial ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LandAcquiredSeparatelyAmount`|Cost of Land Acquired Separately|currency| | |18|2|
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoanAmount`|Total Mortgage Loan|currency| | |18|2|
|`LoanApplicationId`|Residential Loan Application ID|reference| |18| | |
|`LoanExclFinMortInsAmt`|Loan Amount Excluding Financed Mortgage Insurance|currency| | |18|2|
|`Name`|Name|string| |255| | |
|`OtherCredit`|Other Credits|currency| | |18|2|
|`OtherNewMortgageLoanAmt`|Other New Mortgage Loans|currency| | |18|2|
|`OutstandingLoanAmount`|Total Outstanding Mortgage Amount|currency| | |18|2|
|`PurchasePriceAmount`|Purchase Price|currency| | |18|2|
|`RemodelAndRepairsAmount`|Cost of Alterations, Improvements, and Repairs|currency| | |18|2|
|`SystemModstamp`|System Modstamp|datetime| | | | |
|`TotalCashDueFromBorrower`|Total Due From Borrower|currency| | |18|2|
|`TotalCredit`|Total Credits|currency| | |18|2|
|`TotalDebtPaidOffAmount`|Total Credit Card and Other Debt Paid Off|currency| | |18|2|
|`TotalEstPaymentAmt`|Proposed Total Monthly Payment|currency| | |18|2|
|`TotalMortgageLoanAndCreditAmt`|Total Mortgage Loans and Credits|currency| | |18|2|
|`TotalMortgageLoansAmount`|Total Mortgage Loans|currency| | |18|2|

## LoanApplicationFinancialFeed

Feed tracking for LoanApplicationFinancial.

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

## LoanApplicationFinancialHistory

History for tracked fields of LoanApplicationFinancial.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loan Application Financial History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoanApplicationFinancialId`|Loan Application Financial ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

