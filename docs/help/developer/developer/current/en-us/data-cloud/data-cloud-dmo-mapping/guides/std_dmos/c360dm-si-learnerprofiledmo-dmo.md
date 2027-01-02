---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61917d6a0a0da096dad786cee72d5a9ec648f0322512a91eaff9ea77037eb3f2
title: Learner Profile DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learnerprofiledmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learnerprofiledmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc15f67b34f03350650801929d79124586fb7a67062078cd0a0837a293a36141
products:
  - Data 360
---
# Learner Profile DMO

## Object Properties

**Object API Name:** `ssot__LearnerProfile__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ContactProfileId** has a FOREIGNKEY relationship with the [Contact Profile DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactprofiledmo-dmo.md) `Id` field.
- **ContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **AcademicTermEnrollmentId** has a FOREIGNKEY relationship with the [Academic Term Enrollment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermenrollmentdmo-dmo.md) `Id` field.
- **SecondaryAdvisorId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **PrimaryAdvisorId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [AcademicLevel](#academiclevel)
- [AcademicStanding](#academicstanding)
- [AcademicTermEnrollmentId](#academictermenrollmentid)
- [AdmitTerm](#admitterm)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [College](#college)
- [Concentration](#concentration)
- [ContactId](#contactid)
- [ContactProfileId](#contactprofileid)
- [CumulativeGpaNumber](#cumulativegpanumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Email](#email)
- [EnrollmentReason](#enrollmentreason)
- [EnrollmentStatus](#enrollmentstatus)
- [ExpectedGraduationDate](#expectedgraduationdate)
- [Gender](#gender)
- [HasParentalFerpa](#hasparentalferpa)
- [HasThirdPartyFerpa](#hasthirdpartyferpa)
- [Id](#id)
- [InstructionMode](#instructionmode)
- [InternalOrganizationId](#internalorganizationid)
- [IsAthlete](#isathlete)
- [IsCampusResident](#iscampusresident)
- [IsDeceased](#isdeceased)
- [IsEnrolledInCareerServices](#isenrolledincareerservices)
- [IsEnrolledInDualDegree](#isenrolledindualdegree)
- [IsFirstGenerationStudent](#isfirstgenerationstudent)
- [IsInternationalStudent](#isinternationalstudent)
- [IsPellGrantEligible](#ispellgranteligible)
- [IsTransferStudent](#istransferstudent)
- [KQ_AcademicTermEnrollmentId](#kq_academictermenrollmentid)
- [KQ_ContactId](#kq_contactid)
- [KQ_ContactProfileId](#kq_contactprofileid)
- [KQ_Id](#kq_id)
- [KQ_PrimaryAdvisorId](#kq_primaryadvisorid)
- [KQ_SecondaryAdvisorId](#kq_secondaryadvisorid)
- [Major](#major)
- [MajorDeclarationTerm](#majordeclarationterm)
- [MatriculationTerm](#matriculationterm)
- [Minor](#minor)
- [Name](#name)
- [PrimaryAdvisorId](#primaryadvisorid)
- [PrimaryAdvisorName](#primaryadvisorname)
- [Pronouns](#pronouns)
- [SecondaryAdvisorId](#secondaryadvisorid)
- [SecondaryAdvisorName](#secondaryadvisorname)
- [SecondConcentration](#secondconcentration)
- [SecondMajor](#secondmajor)
- [SecondMinor](#secondminor)
- [StudentIdNumber](#studentidnumber)
- [StudyYearClassification](#studyyearclassification)
- [TotalUnitsCompleted](#totalunitscompleted)

### AcademicLevel

- **Field API Name:** `ssot__AcademicLevel__c`
- **Data Type:** TEXT
- **Description:** The learner's academic level.

### AcademicStanding

- **Field API Name:** `ssot__AcademicStanding__c`
- **Data Type:** TEXT
- **Description:** The learner's academic standing. Example values include Probation 1, Probation 2, Suspension.

### AcademicTermEnrollmentId

- **Field API Name:** `ssot__AcademicTermEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** The Academic Term Enrollment associated with the Learner Profile.

### AdmitTerm

- **Field API Name:** `ssot__AdmitTerm__c`
- **Data Type:** TEXT
- **Description:** The academic term in which the learner was admitted to the education institute.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### College

- **Field API Name:** `ssot__College__c`
- **Data Type:** TEXT
- **Description:** The name of the education institution associated with the Learner Profile.

### Concentration

- **Field API Name:** `ssot__Concentration__c`
- **Data Type:** TEXT
- **Description:** The first concentration of the learner. Example values include BA Economics.

### ContactId

- **Field API Name:** `ssot__ContactId__c`
- **Data Type:** TEXT
- **Description:** The Contact associated with the Learner Profile.

### ContactProfileId

- **Field API Name:** `ssot__ContactProfileId__c`
- **Data Type:** TEXT
- **Description:** The Contact Profile associated with the Learner Profile.

### CumulativeGpaNumber

- **Field API Name:** `ssot__CumulativeGpaNumber__c`
- **Data Type:** DOUBLE
- **Description:** The cumulative grade point average of the learner.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Email

- **Field API Name:** `ssot__Email__c`
- **Data Type:** TEXT
- **Description:** The email address of the learner.

### EnrollmentReason

- **Field API Name:** `ssot__EnrollmentReason__c`
- **Data Type:** TEXT
- **Description:** The learner's enrollment reason. Example values include First Time, Continuing, Re-admit, Transfer in.

### EnrollmentStatus

- **Field API Name:** `ssot__EnrollmentStatus__c`
- **Data Type:** TEXT
- **Description:** The learner's enrollment status for the academic term.

### ExpectedGraduationDate

- **Field API Name:** `ssot__ExpectedGraduationDate__c`
- **Data Type:** DATEONLY
- **Description:** The learner's expected graduation date.

### Gender

- **Field API Name:** `ssot__Gender__c`
- **Data Type:** TEXT
- **Description:** The learner's gender.

### HasParentalFerpa

- **Field API Name:** `ssot__HasParentalFerpa__c`
- **Data Type:** BOOLEAN
- **Description:** Whether parental FERPA block is applicable on the learner's records (true) or not (false).

### HasThirdPartyFerpa

- **Field API Name:** `ssot__HasThirdPartyFerpa__c`
- **Data Type:** BOOLEAN
- **Description:** Whether third-party FERPA block is applicable on the learner's records (true) or not (false).

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearnerProfile record. Maximum size is 15 characters.

### InstructionMode

- **Field API Name:** `ssot__InstructionMode__c`
- **Data Type:** TEXT
- **Description:** The mode of instructions of the learner's classes. Example values include Online, Offline, and Hybrid.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsAthlete

- **Field API Name:** `ssot__IsAthlete__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the learner is an athlete (true) or not (false).

### IsCampusResident

- **Field API Name:** `ssot__IsCampusResident__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the learner resides on campus (true) or not (false).

### IsDeceased

- **Field API Name:** `ssot__IsDeceased__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the learner is deceased (true) or not (false).

### IsEnrolledInCareerServices

- **Field API Name:** `ssot__IsEnrolledInCareerServices__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the learner is enrolled in career services at the institute (true) or not (false).

### IsEnrolledInDualDegree

- **Field API Name:** `ssot__IsEnrolledInDualDegree__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the learner is enrolled in a dual degree (true) or not (false).

### IsFirstGenerationStudent

- **Field API Name:** `ssot__IsFirstGenerationStudent__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the learner is a first generation student (true) or not (false).

### IsInternationalStudent

- **Field API Name:** `ssot__IsInternationalStudent__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the learner is an international student (true) or not (false).

### IsPellGrantEligible

- **Field API Name:** `ssot__IsPellGrantEligible__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the learner is eligible for the Pell Grant (true) or not (false).

### IsTransferStudent

- **Field API Name:** `ssot__IsTransferStudent__c`
- **Data Type:** BOOLEAN
- **Description:** Whether the learner is a transfer student (true) or not (false).

### KQ_AcademicTermEnrollmentId

- **Field API Name:** `KQ_AcademicTermEnrollmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermEnrollmentId

### KQ_ContactId

- **Field API Name:** `KQ_ContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactId

### KQ_ContactProfileId

- **Field API Name:** `KQ_ContactProfileId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactProfileId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PrimaryAdvisorId

- **Field API Name:** `KQ_PrimaryAdvisorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PrimaryAdvisorId

### KQ_SecondaryAdvisorId

- **Field API Name:** `KQ_SecondaryAdvisorId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SecondaryAdvisorId

### Major

- **Field API Name:** `ssot__Major__c`
- **Data Type:** TEXT
- **Description:** The learner's first major. Example values include BA Economics, BTech Computer Science.

### MajorDeclarationTerm

- **Field API Name:** `ssot__MajorDeclarationTerm__c`
- **Data Type:** TEXT
- **Description:** The academic term in which the learner declared their major.

### MatriculationTerm

- **Field API Name:** `ssot__MatriculationTerm__c`
- **Data Type:** TEXT
- **Description:** The academic term in which the learner enrolled at the institute.

### Minor

- **Field API Name:** `ssot__Minor__c`
- **Data Type:** TEXT
- **Description:** The learner's first minor. Example values include AI/ML, Psychology Minor.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the learner profile record.

### PrimaryAdvisorId

- **Field API Name:** `ssot__PrimaryAdvisorId__c`
- **Data Type:** TEXT
- **Description:** The User that's  the primary advisor associated with the Learner Profile.

### PrimaryAdvisorName

- **Field API Name:** `ssot__PrimaryAdvisorName__c`
- **Data Type:** TEXT
- **Description:** The name of the learner's primary advisor.

### Pronouns

- **Field API Name:** `ssot__Pronouns__c`
- **Data Type:** TEXT
- **Description:** The learner's preferred gender pronouns.

### SecondaryAdvisorId

- **Field API Name:** `ssot__SecondaryAdvisorId__c`
- **Data Type:** TEXT
- **Description:** The User that's  the secondary advisor associated with the Learner Profile.

### SecondaryAdvisorName

- **Field API Name:** `ssot__SecondaryAdvisorName__c`
- **Data Type:** TEXT
- **Description:** The name of the learner's secondary advisor.

### SecondConcentration

- **Field API Name:** `ssot__SecondConcentration__c`
- **Data Type:** TEXT
- **Description:** The second concentration of the learner. Example values include BA Economics.

### SecondMajor

- **Field API Name:** `ssot__SecondMajor__c`
- **Data Type:** TEXT
- **Description:** The learner's second major. Example values include BA Economics, BTech Computer Science.

### SecondMinor

- **Field API Name:** `ssot__SecondMinor__c`
- **Data Type:** TEXT
- **Description:** The learner's second minor. Example values include AI/ML, Psychology MInor.

### StudentIdNumber

- **Field API Name:** `ssot__StudentIdNumber__c`
- **Data Type:** TEXT
- **Description:** The identifier issued to the learner by the institution.

### StudyYearClassification

- **Field API Name:** `ssot__StudyYearClassification__c`
- **Data Type:** TEXT
- **Description:** The learner's study year classification. Example values include Freshman, Sophomore, Senior.

### TotalUnitsCompleted

- **Field API Name:** `ssot__TotalUnitsCompleted__c`
- **Data Type:** DOUBLE
- **Description:** The total number of units attempted by the learner.
