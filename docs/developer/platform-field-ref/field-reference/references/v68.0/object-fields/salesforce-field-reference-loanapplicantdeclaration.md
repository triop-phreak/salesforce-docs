---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 935ff455379199c950275465b2cce7a744b3bf3d487c50bcc7b233eaba91c173
title: LoanApplicantDeclaration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loanapplicantdeclaration.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loanapplicantdeclaration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84cf61848dcb74b8e8f95fc620ae6ca44d17ca22e688cf9f568c374240725650
products:
  - Salesforce Platform
---

# LoanApplicantDeclaration

Represents financial issues like foreclosure, lawsuits, or defaults of the applicant or co-applicant. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoanApplicantDeclaration in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`BankruptcyType`|Bankruptcy Type|multipicklist| |4099|0| |
|`BorrowedAmount`|Amount Borrowed|currency| | |18|2|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DeclarationExtIdentifier`|Loan Applicant Declaration External ID|string| |255| | |
|`HasBorrowedMoney`|Borrowing Money|boolean| | | | |
|`HasDeclaredBankruptcy`|Declared Bankruptcy|boolean| | | | |
|`HasDeedSurrender`|Surrendered Deed in Lieu of Foreclosure|boolean| | | | |
|`HasOutstandingJudgement`|Outstanding Judgments|boolean| | | | |
|`HasOwnershipInterest`|Ownership Interest|boolean| | | | |
|`HasPastShortSale`|Short Sale|boolean| | | | |
|`HasPropertyForeclosed`|Foreclosed Property|boolean| | | | |
|`HasUndisclAddlCreditApp`|Undisclosed New Credit|boolean| | | | |
|`HasUndisclAddlPropApp`|Undisclosed Loan on Other Property|boolean| | | | |
|`Id`|Loan Applicant Declaration ID|id| |18| | |
|`IsCoSignerUndisclDebt`|Co-Signer or Guarantor on Undisclosed Loan or Debt|boolean| | | | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsPartyToLawsuit`|Party to Lawsuit|boolean| | | | |
|`IsPresentlyDelinquent`|Delinquent or in Default on Debt|boolean| | | | |
|`IsPrimaryResidence`|Primary Residence|boolean| | | | |
|`IsRelatedToSeller`|Relationship or Affiliation with Seller|boolean| | | | |
|`IsSubjectToPriorityLien`|Property Subject to Priority Clean Energy Lien|boolean| | | | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoanApplicantId`|Loan Applicant ID|reference| |18| | |
|`LoanApplicationId`|Residential Loan Application ID|reference| |18| | |
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`PriorPropertyTitleType`|Prior Ownership Title Type|picklist| |40| | |
|`PriorPropertyUsageType`|Prior Ownership Type|picklist| |40| | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoanApplicantDeclarationFeed

Feed tracking for LoanApplicantDeclaration.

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

## LoanApplicantDeclarationHistory

History for tracked fields of LoanApplicantDeclaration.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loan Applicant Declaration History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoanApplicantDeclarationId`|Loan Applicant Declaration ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## LoanApplicantDeclarationShare

Sharing for LoanApplicantDeclaration.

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

