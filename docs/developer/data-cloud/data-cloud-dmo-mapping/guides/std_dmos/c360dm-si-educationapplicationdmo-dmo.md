---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f86778560fb17e033f7ded3a63f20d6b9b36916df493a0ebf27537673b77db36
title: Education Application DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-educationapplicationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-educationapplicationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00574deb65842d63d7fda3bec7f797dcc8db9961ba4618d569d777ff7a352577
products:
  - Data 360
---
# Education Application DMO

## Object Properties

**Object API Name:** `ssot__EducationApplication__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **SubmittedByContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.
- **ProgramTermApplnTimelineId** has a FOREIGNKEY relationship with the [Program Term Application Timeline DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programtermapplicationtimelinedmo-dmo.md) `Id` field.
- **OpportunityId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **LearningProgramId** has a FOREIGNKEY relationship with the [Learning Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningprogramdmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [AcademicTermId](#academictermid)
- [AccessProgramStatus](#accessprogramstatus)
- [AmountPaidAmount](#amountpaidamount)
- [ApplicantEmailText](#applicantemailtext)
- [ApplicantPhoneText](#applicantphonetext)
- [ApplicationId](#applicationid)
- [CareStatus](#carestatus)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactId](#contactid)
- [CreditSchemeType](#creditschemetype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DecisionReleaseDate](#decisionreleasedate)
- [DependentsStatus](#dependentsstatus)
- [DueDate](#duedate)
- [EstrangementStatus](#estrangementstatus)
- [HighestQualificationType](#highestqualificationtype)
- [Id](#id)
- [InitialCreditsNumber](#initialcreditsnumber)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_ContactId](#kq_contactid)
- [KQ_Id](#kq_id)
- [KQ_LearningProgramId](#kq_learningprogramid)
- [KQ_OpportunityId](#kq_opportunityid)
- [KQ_ProgramTermApplnTimelineId](#kq_programtermapplntimelineid)
- [KQ_SubmittedByContactId](#kq_submittedbycontactid)
- [LearningProgramId](#learningprogramid)
- [Name](#name)
- [NonstandardCreditsType](#nonstandardcreditstype)
- [OpportunityId](#opportunityid)
- [PaymentDateTime](#paymentdatetime)
- [ProgramTermApplnTimelineId](#programtermapplntimelineid)
- [ReligiousBackgroundText](#religiousbackgroundtext)
- [SubmittedByContactId](#submittedbycontactid)
- [UcasSchemeCode](#ucasschemecode)

### AcademicTermId

- **Field API Name:** `ssot__AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The academic term associated with the application.

### AccessProgramStatus

- **Field API Name:** `AccessProgramStatus__c`
- **Data Type:** TEXT
- **Description:** Indicates the access program status of the applicant. Access programs are designed to prepare individuals for entry into higher education.

### AmountPaidAmount

- **Field API Name:** `ssot__AmountPaidAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount paid for the application.

### ApplicantEmailText

- **Field API Name:** `ssot__ApplicantEmailText__c`
- **Data Type:** TEXT
- **Description:** The email address of the applicant.

### ApplicantPhoneText

- **Field API Name:** `ssot__ApplicantPhoneText__c`
- **Data Type:** TEXT
- **Description:** The phone number of the applicant.

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** The application associated with the Education Application.

### CareStatus

- **Field API Name:** `CareStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the care status of the applicant.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The contact associated with an individual application.

### CreditSchemeType

- **Field API Name:** `CreditSchemeType__c`
- **Data Type:** TEXT
- **Description:** Specifies the scheme or framework used to award credits.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DecisionReleaseDate

- **Field API Name:** `ssot__DecisionReleaseDate__c`
- **Data Type:** TEXT
- **Description:** The date when the application decision is announced.

### DependentsStatus

- **Field API Name:** `DependentsStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the dependents status of the applicant.

### DueDate

- **Field API Name:** `ssot__DueDate__c`
- **Data Type:** DATEONLY
- **Description:** The last date when applicants can apply for admission.

### EstrangementStatus

- **Field API Name:** `EstrangementStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the estrangement status of the applicant.

### HighestQualificationType

- **Field API Name:** `HighestQualificationType__c`
- **Data Type:** TEXT
- **Description:** Specifies the highest qualification held by the applicant when entering the course.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this EducationApplication record. Maximum size is 15 characters.

### InitialCreditsNumber

- **Field API Name:** `InitialCreditsNumber__c`
- **Data Type:** DOUBLE
- **Description:** The number of credits that the applicant enter the course with.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningProgramId

- **Field API Name:** `KQ_LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningProgramId

### KQ_OpportunityId

- **Field API Name:** `KQ_OpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OpportunityId

### KQ_ProgramTermApplnTimelineId

- **Field API Name:** `KQ_ProgramTermApplnTimelineId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramTermApplnTimelineId

### KQ_SubmittedByContactId

- **Field API Name:** `KQ_SubmittedByContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SubmittedByContactId

### LearningProgramId

- **Field API Name:** `ssot__LearningProgramId__c`
- **Data Type:** TEXT
- **Description:** The learning program associated with the application.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Education Application.

### NonstandardCreditsType

- **Field API Name:** `NonstandardCreditsType__c`
- **Data Type:** TEXT
- **Description:** Specifies the nonstandard credits awarded to the individual from prior learning outside of a formal education context.

### OpportunityId

- **Field API Name:** `ssot__OpportunityId__c`
- **Data Type:** TEXT
- **Description:** The Opportunity associated with the Individual Application.

### PaymentDateTime

- **Field API Name:** `ssot__PaymentDateTime__c`
- **Data Type:** DATETIME
- **Description:** Application fee payment date.

### ProgramTermApplnTimelineId

- **Field API Name:** `ssot__ProgramTermApplnTimelineId__c`
- **Data Type:** TEXT
- **Description:** The Program Term Application Timeline associated with an Individual Application.

### ReligiousBackgroundText

- **Field API Name:** `ReligiousBackgroundText__c`
- **Data Type:** TEXT
- **Description:** Specifies the religious background of the applicant before entering the course.

### SubmittedByContactId

- **Field API Name:** `ssot__SubmittedByContactId__c`
- **Data Type:** TEXT
- **Description:** Application can be submitted by a contact.

### UcasSchemeCode

- **Field API Name:** `UcasSchemeCode__c`
- **Data Type:** TEXT
- **Description:** The Universities and Colleges Admissions Service (UCAS) scheme code that's associated with the individual application.
