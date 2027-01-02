---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8a60800b47fff63f717df2b2121d9fedb6011ff3583df53369de8de4501ea64b
title: LoanApplicantEmployment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-field-ref/field-reference/references/v68.0/object-fields/salesforce-field-reference-loanapplicantemployment.md
canonical_url: https://developer.salesforce.com/docs/platform/field-reference/references/field-reference/salesforce-field-reference-loanapplicantemployment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b9a24a2bcaca8771416588107734d97cdfbb96264baa55e3b512331e97be8c6
products:
  - Salesforce Platform
---

# LoanApplicantEmployment

Represents details about the borrower's or co-borrower's current and past employment. This object is available in API version 47.0 and later.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see LoanApplicantEmployment in the *Developer Guide*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`CurrentJobAdditionalMonthCount`|Additional Months at Current Job|int|2| | | |
|`CurrentJobYearCount`|Years at Current Job|int|2| | | |
|`EmployerAddress`|Employer Address|address| | | | |
|`EmployerCity`|Employer City|string| |40| | |
|`EmployerCountry`|Employer Country|string| |80| | |
|`EmployerGeocodeAccuracy`|Employer Geocode Accuracy|picklist| |40| | |
|`EmployerLatitude`|Employer Latitude|double| | |18|15|
|`EmployerLongitude`|Employer Longitude|double| | |18|15|
|`EmployerName`|Employer Name|string| |255| | |
|`EmployerPhone`|Employer Phone|phone| |40| | |
|`EmployerPostalCode`|Employer Postal Code|string| |20| | |
|`EmployerState`|Employer State|string| |80| | |
|`EmployerStreet`|Employer Street|textarea| |255| | |
|`EmploymentExtIdentifier`|Loan Applicant Employment External ID|string| |255| | |
|`EndDate`|End Date|date| | | | |
|`Id`|Loan Applicant Employment ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`IsLessThanQuarterShare`|Owns Less Than 25%|boolean| | | | |
|`IsRelToTransactionParty`|Employed by Party to Transaction|boolean| | | | |
|`IsSelfEmployed`|Self-Employed|boolean| | | | |
|`JobTitle`|Job Title or Type of Business|string| |255| | |
|`LastModifiedById`|Last Modified By ID|reference| |18| | |
|`LastModifiedDate`|Last Modified Date|datetime| | | | |
|`LastReferencedDate`|Last Referenced Date|datetime| | | | |
|`LastViewedDate`|Last Viewed Date|datetime| | | | |
|`LoanApplicantId`|Loan Applicant ID|reference| |18| | |
|`LoanApplicationId`|Residential Loan Application ID|reference| |18| | |
|`MonthlyBaseIncomeAmount`|Monthly Base Income|currency| | |18|2|
|`MonthlyBonusAmount`|Monthly Bonus|currency| | |18|2|
|`MonthlyCommissionAmount`|Monthly Commission|currency| | |18|2|
|`MonthlyIncome`|Monthly Income|currency| | |18|2|
|`MonthlyMilitaryEntlAmt`|Monthly Military Entitlement|currency| | |18|2|
|`MonthlyOtherIncomeAmount`|Other Monthly Income|currency| | |18|2|
|`MonthlyOvertimeAmount`|Monthly Overtime|currency| | |18|2|
|`MonthlyTotalIncomeAmount`|Total Monthly Income|currency| | |18|2|
|`Name`|Name|string| |255| | |
|`OwnerId`|Owner ID|reference| |18| | |
|`StartDate`|Start Date|date| | | | |
|`SystemModstamp`|System Modstamp|datetime| | | | |

## LoanApplicantEmploymentFeed

Feed tracking for LoanApplicantEmployment.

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

## LoanApplicantEmploymentHistory

History for tracked fields of LoanApplicantEmployment.

This guide only lists certain information for each object. For more information, including descriptions of the fields, see [*StandardObjectName*History](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm) in the *Object Reference for the Salesforce Platform*.

|Field Name|Field Label|Type|Digits|Length|Precision|Scale|
|----------|-----------|----|------|------|---------|-----|
|`CreatedById`|Created By ID|reference| |18| | |
|`CreatedDate`|Created Date|datetime| | | | |
|`DataType`|Datatype|picklist| |40| | |
|`Field`|Changed Field|picklist| |255| | |
|`Id`|Loan Applicant Employment History ID|id| |18| | |
|`IsDeleted`|Deleted|boolean| | | | |
|`LoanApplicantEmploymentId`|Loan Applicant Employment ID|reference| |18| | |
|`NewValue`|New Value|anyType| |255| | |
|`OldValue`|Old Value|anyType| |255| | |

## LoanApplicantEmploymentShare

Sharing for LoanApplicantEmployment.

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

