---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9fcd87768a272b409b1843f7827e17da6a29f17857a107fdc7c2a4065900321
title: Borrower Employment Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-borrower-employment-output.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-borrower-employment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb10c364c76d967587fe1779d6b8eb7bede778fbafc7d54f8acdc6550503c52f
products:
  - Financial Services
---

# Borrower Employment Output

Represents details about the borrower's or co-borrower's current and past employment.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`createdById`|String|ID of the user who created this record.|Small, 48.0|48.0|
|`createdDate`|String|Date and time when this record was created.|Small, 48.0|48.0|
|`currentJobAdditionalMonthCount`|Integer|Additional number of months employed at this job (less than 12).|Small, 48.0|48.0|
|`currentJobYearCount`|Integer|Number of full years employed at this job.|Small, 48.0|48.0|
|`employerAddress`|[Address Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-address-output.md)[]|Address of borrower's employer or business.|Small, 48.0|48.0|
|`employerName`|String|Name of borrower's employer or business.|Small, 48.0|48.0|
|`employerPhone`|String|Employer's phone number.|Small, 48.0|48.0|
|`endDate`|String|Borrower's last date of employment at this job.|Small, 48.0|48.0|
|`extendedFields`|[Extended Fields Output](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-extended-fields-output.md)[]|Custom fields related to the borrower’s employment.|Big, 48.0|48.0|
|`externalId`|String|Identifier assigned to imported employer data by external data source (if applicable).|Small, 48.0|48.0|
|`id`|String|ID of the borrower’s employment.|Small, 48.0|48.0|
|`isDeleted`|Boolean|Indicates whether the employment record is deleted.|Small, 48.0|48.0|
|`isLessThanQuarterShare`|Boolean|Indicates whether borrower owns less than 25% of this business (if applicable).|Small, 48.0|48.0|
|`isRelToTransactionParty`|Boolean|Indicates whether borrower is employed by a family member, property seller, real estate agent, or other person party to the loan application transaction.|Small, 48.0|48.0|
|`isSelfEmployed`|Boolean|Indicates whether borrower is self-employed or owns the business.|Small, 48.0|48.0|
|`jobTitle`|String|Borrower's job title or employer's business or industry type.|Small, 48.0|48.0|
|`lastModifiedBy`|String|ID of the user who last modified this record.|Small, 48.0|48.0|
|`lastModifiedDate`|String|Date and time when a user last modified this record.|Small, 48.0|48.0|
|`lastReferencedDate`|String|Date and time when a user last referenced this record.|Small, 48.0|48.0|
|`lastViewedDate`|String|Date and time when a user last viewed this record.|Small, 48.0|48.0|
|`loanApplicantId`|String|ID of the borrower record.|Small, 48.0|48.0|
|`loanApplicationId`|String|ID of the loan application record.|Small, 48.0|48.0|
|`monthlyBaseIncomeAmount`|Double|Borrower's monthly bonus from this job.|Small, 48.0|48.0|
|`monthlyBonusAmount`|Double|Borrower's monthly bonus from this job.|Small, 48.0|48.0|
|`monthlyCommissionAmount`|Double|Borrower's monthly commission from this job.|Small, 48.0|48.0|
|`monthlyIncome`|Double|Borrower's monthly income or loss from this business.|Small, 48.0|48.0|
|`monthlyMilitaryEntitlementAmt`|Double|Borrower's monthly military entitlement from this job.|Small, 48.0|48.0|
|`monthlyOtherIncomeAmount`|Double|Borrower's other monthly income from this job.|Small, 48.0|48.0|
|`monthlyOvertimeAmount`|Double|Borrower's monthly overtime income from this job.|Small, 48.0|48.0|
|`monthlyTotalIncomeAmount`|Double|Borrower's monthly total income from this job.|Small, 48.0|48.0|
|`name`|String|Name of the loan applicant employment.|Small, 48.0|48.0|
|`ownerId`|String|ID of the user who owns this record.|Small, 48.0|48.0|
|`startDate`|String|Name of the loan applicant employment.|Small, 48.0|48.0|
|`systemModstamp`|String|Date and time when a user or automated process (such as a trigger) last modified this record.|Small, 48.0|48.0|

