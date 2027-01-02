---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07400dd90eac5230ea0cc7fd6d74f52ca833abfa44507df290cb94fe76d6b30c
title: Application DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-applicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bdc859a6ce90ed9318a8ecec747e3ab9556b086520d7b3f9ed967bd2bf9d2af5
products:
  - Data 360
---
# Application DMO

## Object Properties

**Object API Name:** `ssot__Application__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialApplicationId** has a FOREIGNKEY relationship with the [Financial Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialapplicationdmo-dmo.md) `Id` field.
- **EducationApplicationId** has a FOREIGNKEY relationship with the [Education Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-educationapplicationdmo-dmo.md) `Id` field.
- **PrimaryApplicantId** has a FOREIGNKEY relationship with the [Applicant DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicantdmo-dmo.md) `Id` field.
- **SubmittedBy** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **SubmittedBy** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **Approver** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **BenefitApplicationId** has a FOREIGNKEY relationship with the [Benefit Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-benefitapplicationdmo-dmo.md) `Id` field.
- **AuthorizationApplicationId** has a FOREIGNKEY relationship with the [Authorization Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-authorizationapplicationdmo-dmo.md) `Id` field.
- **SavedApplicationReferenceId** has a FOREIGNKEY relationship with the [Saved Application Reference DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-savedapplicationreferencedmo-dmo.md) `Id` field.
- **RecruitmentPostingId** has a FOREIGNKEY relationship with the [Recruitment Posting DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentpostingdmo-dmo.md) `Id` field.
- **ParentApplication** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **OwnerId** has a FOREIGNKEY relationship with the [User Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-usergroupdmo-dmo.md) `Id` field.
- **LearnerFinclAidApplnId** has a FOREIGNKEY relationship with the [Learner Financial Aid Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerfinancialaidapplicationdmo-dmo.md) `Id` field.
- **BusinessTypeId** has a FOREIGNKEY relationship with the [Business Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businesstypedmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [AmountPaid](#amountpaid)
- [ApplicationCategory](#applicationcategory)
- [ApplicationName](#applicationname)
- [ApplicationNumber](#applicationnumber)
- [ApplicationReferenceNumber](#applicationreferencenumber)
- [ApplicationStage](#applicationstage)
- [ApplicationStatus](#applicationstatus)
- [ApplicationSummaryText](#applicationsummarytext)
- [ApplicationTier](#applicationtier)
- [AppliedDateTime](#applieddatetime)
- [ApplyToOrganizationId](#applytoorganizationid)
- [ApprovedDateTime](#approveddatetime)
- [Approver](#approver)
- [AuthorizationApplicationId](#authorizationapplicationid)
- [BenefitApplicationId](#benefitapplicationid)
- [BusinessTypeId](#businesstypeid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CityName](#cityname)
- [CountryName](#countryname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EducationApplicationId](#educationapplicationid)
- [FinancialApplicationId](#financialapplicationid)
- [FundingApplication](#fundingapplication)
- [GeocodeAccuracy](#geocodeaccuracy)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsApprovalRequired](#isapprovalrequired)
- [IsOwnerEditable](#isownereditable)
- [IsSubmitted](#issubmitted)
- [IsSubmittedByThirdParty](#issubmittedbythirdparty)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AccountId](#kq_accountid)
- [KQ_Approver](#kq_approver)
- [KQ_AuthorizationApplicationId](#kq_authorizationapplicationid)
- [KQ_BenefitApplicationId](#kq_benefitapplicationid)
- [KQ_EducationApplicationId](#kq_educationapplicationid)
- [KQ_FinancialApplicationId](#kq_financialapplicationid)
- [KQ_Id](#kq_id)
- [KQ_LearnerFinclAidApplnId](#kq_learnerfinclaidapplnid)
- [KQ_OwnerId](#kq_ownerid)
- [KQ_ParentApplication](#kq_parentapplication)
- [KQ_PrimaryApplicantId](#kq_primaryapplicantid)
- [KQ_RecruitmentPostingId](#kq_recruitmentpostingid)
- [KQ_SavedApplicationReferenceId](#kq_savedapplicationreferenceid)
- [KQ_SubmittedBy](#kq_submittedby)
- [Latitude](#latitude)
- [LearnerFinclAidApplnId](#learnerfinclaidapplnid)
- [Longitude](#longitude)
- [MatchScoreNumber](#matchscorenumber)
- [MatchScoreReasonText](#matchscorereasontext)
- [Name](#name)
- [OwnerId](#ownerid)
- [OwnerObject](#ownerobject)
- [ParentApplication](#parentapplication)
- [PaymentDate](#paymentdate)
- [PostalCode](#postalcode)
- [PrimaryApplicantId](#primaryapplicantid)
- [RecruitmentPostingId](#recruitmentpostingid)
- [RejectionReason](#rejectionreason)
- [RequirementsCompleteDateTime](#requirementscompletedatetime)
- [ReturnReasonDesc](#returnreasondesc)
- [SavedApplicationReferenceId](#savedapplicationreferenceid)
- [StateName](#statename)
- [StreetName](#streetname)
- [SubmissionDateTime](#submissiondatetime)
- [SubmittedBy](#submittedby)
- [UsageType](#usagetype)
- [WasReturned](#wasreturned)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with the individual application.

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The ID of the applicant's account.

### AmountPaid

- **Field API Name:** `ssot__AmountPaid__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the amount paid. Do not include currency symbols or commas.

### ApplicationCategory

- **Field API Name:** `ssot__ApplicationCategory__c`
- **Data Type:** TEXT
- **Description:** The service category of the application.

### ApplicationName

- **Field API Name:** `ssot__ApplicationName__c`
- **Data Type:** TEXT
- **Description:** Descriptive name for the application.

### ApplicationNumber

- **Field API Name:** `ssot__ApplicationNumber__c`
- **Data Type:** TEXT
- **Description:** A unique number for the application that's  visible to end users. In Salesforce CRM, this is auto-generated when the application is saved.

### ApplicationReferenceNumber

- **Field API Name:** `ssot__ApplicationReferenceNumber__c`
- **Data Type:** TEXT
- **Description:** The custom reference number assigned to the application.

### ApplicationStage

- **Field API Name:** `ApplicationStage__c`
- **Data Type:** TEXT
- **Description:** Specifies the stage of the application for a product that is submitted by the applicant.

### ApplicationStatus

- **Field API Name:** `ssot__ApplicationStatus__c`
- **Data Type:** TEXT
- **Description:** Values of Application Status may include: In-Progress, Approved and Declined.

### ApplicationSummaryText

- **Field API Name:** `ssot__ApplicationSummaryText__c`
- **Data Type:** TEXT
- **Description:** A summary of the information provided in the application.

### ApplicationTier

- **Field API Name:** `ssot__ApplicationTier__c`
- **Data Type:** TEXT
- **Description:** Categorizes the ways an application can be processed.

### AppliedDateTime

- **Field API Name:** `ssot__AppliedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date on which the application was received from the applicant.

### ApplyToOrganizationId

- **Field API Name:** `ssot__ApplyToOrganizationId__c`
- **Data Type:** TEXT
- **Description:** The organization to which the application is submitted.

### ApprovedDateTime

- **Field API Name:** `ssot__ApprovedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date on which the application was approved.

### Approver

- **Field API Name:** `ssot__Approver__c`
- **Data Type:** TEXT
- **Description:** Approver who approved the application.

### AuthorizationApplicationId

- **Field API Name:** `ssot__AuthorizationApplicationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the application submitted for authorization. For example, License, Permit.

### BenefitApplicationId

- **Field API Name:** `ssot__BenefitApplicationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the application submitted to request for benefit allocation.

### BusinessTypeId

- **Field API Name:** `BusinessTypeId__c`
- **Data Type:** TEXT
- **Description:** The type of business activity for this application.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CityName

- **Field API Name:** `CityName__c`
- **Data Type:** TEXT
- **Description:** City name of a location.

### CountryName

- **Field API Name:** `CountryName__c`
- **Data Type:** TEXT
- **Description:** Country name of a location.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Text description provided by the applicant.

### EducationApplicationId

- **Field API Name:** `ssot__EducationApplicationId__c`
- **Data Type:** TEXT
- **Description:** The Education Application associated with the Application.

### FinancialApplicationId

- **Field API Name:** `ssot__FinancialApplicationId__c`
- **Data Type:** TEXT
- **Description:** Reference to the sub-type financial application.

### FundingApplication

- **Field API Name:** `ssot__FundingApplication__c`
- **Data Type:** TEXT
- **Description:** Associates the application form submitted to request grant funding.

### GeocodeAccuracy

- **Field API Name:** `GeocodeAccuracy__c`
- **Data Type:** TEXT
- **Description:** Geocode accuracy of a location.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Application record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsApprovalRequired

- **Field API Name:** `ssot__IsApprovalRequired__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the application requires an approver to approve it or can proceed without approval.

### IsOwnerEditable

- **Field API Name:** `ssot__IsOwnerEditable__c`
- **Data Type:** BOOLEAN
- **Description:** True if the Owner of the application can be edited and changed.

### IsSubmitted

- **Field API Name:** `ssot__IsSubmitted__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the individual application was submitted.

### IsSubmittedByThirdParty

- **Field API Name:** `ssot__IsSubmittedByThirdParty__c`
- **Data Type:** BOOLEAN
- **Description:** Set true if the application is submitted by any third party.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_Approver

- **Field API Name:** `KQ_Approver__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Approver

### KQ_AuthorizationApplicationId

- **Field API Name:** `KQ_AuthorizationApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AuthorizationApplicationId

### KQ_BenefitApplicationId

- **Field API Name:** `KQ_BenefitApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BenefitApplicationId

### KQ_EducationApplicationId

- **Field API Name:** `KQ_EducationApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EducationApplicationId

### KQ_FinancialApplicationId

- **Field API Name:** `KQ_FinancialApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialApplicationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearnerFinclAidApplnId

- **Field API Name:** `KQ_LearnerFinclAidApplnId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearnerFinclAidApplnId

### KQ_OwnerId

- **Field API Name:** `KQ_OwnerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OwnerId

### KQ_ParentApplication

- **Field API Name:** `KQ_ParentApplication__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentApplication

### KQ_PrimaryApplicantId

- **Field API Name:** `KQ_PrimaryApplicantId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryApplicantId

### KQ_RecruitmentPostingId

- **Field API Name:** `KQ_RecruitmentPostingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecruitmentPostingId

### KQ_SavedApplicationReferenceId

- **Field API Name:** `KQ_SavedApplicationReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SavedApplicationReferenceId

### KQ_SubmittedBy

- **Field API Name:** `KQ_SubmittedBy__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubmittedBy

### Latitude

- **Field API Name:** `Latitude__c`
- **Data Type:** DOUBLE
- **Description:** Latitude of a location.

### LearnerFinclAidApplnId

- **Field API Name:** `LearnerFinclAidApplnId__c`
- **Data Type:** TEXT
- **Description:** The reference to the learner's financial aid application.

### Longitude

- **Field API Name:** `Longitude__c`
- **Data Type:** DOUBLE
- **Description:** Longitude of a location.

### MatchScoreNumber

- **Field API Name:** `ssot__MatchScoreNumber__c`
- **Data Type:** DOUBLE
- **Description:** Indicates the degree to which the application matches the job position's requirements.

### MatchScoreReasonText

- **Field API Name:** `ssot__MatchScoreReasonText__c`
- **Data Type:** TEXT
- **Description:** An explanation of how the match score was determined.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Application Form.

### OwnerId

- **Field API Name:** `OwnerId__c`
- **Data Type:** TEXT
- **Description:** The Application's owner.

### OwnerObject

- **Field API Name:** `OwnerObject__c`
- **Data Type:** TEXT
- **Description:** Indicates the Owner object name. For example, User, UserGroup.

### ParentApplication

- **Field API Name:** `ssot__ParentApplication__c`
- **Data Type:** TEXT
- **Description:** Parent application.

### PaymentDate

- **Field API Name:** `ssot__PaymentDate__c`
- **Data Type:** DATETIME
- **Description:** The date on which application fee was paid.

### PostalCode

- **Field API Name:** `PostalCode__c`
- **Data Type:** TEXT
- **Description:** Postal code of a location.

### PrimaryApplicantId

- **Field API Name:** `ssot__PrimaryApplicantId__c`
- **Data Type:** TEXT
- **Description:** If several individuals are applicants on a single Application Form, this identifies one of them as the main applicant.

### RecruitmentPostingId

- **Field API Name:** `ssot__RecruitmentPostingId__c`
- **Data Type:** TEXT
- **Description:** The recruitment posting associated with the application form.

### RejectionReason

- **Field API Name:** `ssot__RejectionReason__c`
- **Data Type:** TEXT
- **Description:** Field describing reason(s) for rejecting an application.

### RequirementsCompleteDateTime

- **Field API Name:** `ssot__RequirementsCompleteDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the applicant fulfilled all the requirements for approval.

### ReturnReasonDesc

- **Field API Name:** `ReturnReasonDesc__c`
- **Data Type:** TEXT
- **Description:** The reason the application was returned to the applicant.

### SavedApplicationReferenceId

- **Field API Name:** `ssot__SavedApplicationReferenceId__c`
- **Data Type:** TEXT
- **Description:** The preliminary application reference that represents the saved application.

### StateName

- **Field API Name:** `StateName__c`
- **Data Type:** TEXT
- **Description:** State name of a location.

### StreetName

- **Field API Name:** `StreetName__c`
- **Data Type:** TEXT
- **Description:** Street name of a location.

### SubmissionDateTime

- **Field API Name:** `SubmissionDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date when the application is submitted.

### SubmittedBy

- **Field API Name:** `ssot__SubmittedBy__c`
- **Data Type:** TEXT
- **Description:** Application submitted by.

### UsageType

- **Field API Name:** `ssot__UsageType__c`
- **Data Type:** TEXT
- **Description:** The cloud use case type for the record.

### WasReturned

- **Field API Name:** `ssot__WasReturned__c`
- **Data Type:** TEXT
- **Description:** True if the application was sent back to the applicant due to errors.
