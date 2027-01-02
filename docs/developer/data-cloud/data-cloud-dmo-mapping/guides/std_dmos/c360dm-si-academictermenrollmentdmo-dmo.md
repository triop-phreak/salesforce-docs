---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ec028887f735ed196b4d32a9193382a8270149916a11b17d2ed6e81f8310e951
title: Academic Term Enrollment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-academictermenrollmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermenrollmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a39294629a5d551c58c2d85eb9182af45065be4733c8863914a6d32836c7bb04
products:
  - Data 360
---
# Academic Term Enrollment DMO

## Object Properties

**Object API Name:** `ssot__AcademicTermEnrollment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearnerContactId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **LearnerAccountId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **AcademicTermId** has a FOREIGNKEY relationship with the [Academic Term DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermdmo-dmo.md) `Id` field.
- **OpportunityId** has a FOREIGNKEY relationship with the [Opportunity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-opportunitydmo-dmo.md) `Id` field.
- **AcademicTermRgstrTimelineId** has a FOREIGNKEY relationship with the [Academic Term Registration Timeline DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academictermregstrntimelinedmo-dmo.md) `Id` field.


## Fields

- [AcademicStanding](#academicstanding)
- [AcademicTermId](#academictermid)
- [AcademicTermRgstrTimelineId](#academictermrgstrtimelineid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CumulativeGradePointAvgNumber](#cumulativegradepointavgnumber)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnrollmentDate](#enrollmentdate)
- [EnrollmentReason](#enrollmentreason)
- [EnrollmentStatus](#enrollmentstatus)
- [ExitDate](#exitdate)
- [ExitReasonText](#exitreasontext)
- [ExpectedStudentLoadNumber](#expectedstudentloadnumber)
- [ExpectedThesisTitleText](#expectedthesistitletext)
- [HoursAttemptedCount](#hoursattemptedcount)
- [Id](#id)
- [IntercalationStatus](#intercalationstatus)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AcademicTermId](#kq_academictermid)
- [KQ_AcademicTermRgstrTimelineId](#kq_academictermrgstrtimelineid)
- [KQ_Id](#kq_id)
- [KQ_LearnerAccountId](#kq_learneraccountid)
- [KQ_LearnerContactId](#kq_learnercontactid)
- [KQ_OpportunityId](#kq_opportunityid)
- [LearnerAccountId](#learneraccountid)
- [LearnerContactId](#learnercontactid)
- [LearnerLoadNumber](#learnerloadnumber)
- [ModeType](#modetype)
- [Name](#name)
- [OpportunityId](#opportunityid)
- [PhdThesisSubmissionDate](#phdthesissubmissiondate)
- [PlacementType](#placementtype)
- [PostgraduateResearchLangPct](#postgraduateresearchlangpct)
- [PostgraduateRschLanguageTxt](#postgraduaterschlanguagetxt)
- [ProgramYearNumber](#programyearnumber)
- [Status](#status)
- [StatusStartDate](#statusstartdate)
- [StudentAcademicLevel](#studentacademiclevel)
- [StudyAbroadType](#studyabroadtype)
- [StudyPhaseType](#studyphasetype)
- [StudyYearClassification](#studyyearclassification)
- [SupervisorHesaIdentifier](#supervisorhesaidentifier)
- [SupervisorPercent](#supervisorpercent)
- [SupervisorUnitType](#supervisorunittype)
- [TermGradePointAverageNumber](#termgradepointaveragenumber)

### AcademicStanding

- **Field API Name:** `ssot__AcademicStanding__c`
- **Data Type:** TEXT
- **Description:** The learner's performance and progress for the term.

### AcademicTermId

- **Field API Name:** `ssot__AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** The Academic Term associated with the Academic Term Enrollment.

### AcademicTermRgstrTimelineId

- **Field API Name:** `ssot__AcademicTermRgstrTimelineId__c`
- **Data Type:** TEXT
- **Description:** The academic term registration timeline associated with the academic term enrollment.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CumulativeGradePointAvgNumber

- **Field API Name:** `ssot__CumulativeGradePointAvgNumber__c`
- **Data Type:** DOUBLE
- **Description:** The learner's cumulative grade point average, which is the average of all grade points achieved.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnrollmentDate

- **Field API Name:** `ssot__EnrollmentDate__c`
- **Data Type:** DATEONLY
- **Description:** The date the student enrolled in the Academic Term.

### EnrollmentReason

- **Field API Name:** `ssot__EnrollmentReason__c`
- **Data Type:** TEXT
- **Description:** The reason the student enrolled in the Academic Term.

### EnrollmentStatus

- **Field API Name:** `ssot__EnrollmentStatus__c`
- **Data Type:** TEXT
- **Description:** The status of a student's enrollment in the Academic Term.

### ExitDate

- **Field API Name:** `ssot__ExitDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the student left the institution.

### ExitReasonText

- **Field API Name:** `ssot__ExitReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason the student left the institution.

### ExpectedStudentLoadNumber

- **Field API Name:** `ExpectedStudentLoadNumber__c`
- **Data Type:** DOUBLE
- **Description:** The estimated full time equivalence that the learner is expected to complete.

### ExpectedThesisTitleText

- **Field API Name:** `ExpectedThesisTitleText__c`
- **Data Type:** TEXT
- **Description:** The PhD thesis title that is expected for the postgraduate course offering participant.

### HoursAttemptedCount

- **Field API Name:** `ssot__HoursAttemptedCount__c`
- **Data Type:** DOUBLE
- **Description:** The number of credit hours or contact hours attempted by a student during the Academic Term.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this AcademicTermEnrollment record. Maximum size is 15 characters.

### IntercalationStatus

- **Field API Name:** `IntercalationStatus__c`
- **Data Type:** TEXT
- **Description:** Specifies the intercalation status of the course offering participant.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AcademicTermId

- **Field API Name:** `KQ_AcademicTermId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermId

### KQ_AcademicTermRgstrTimelineId

- **Field API Name:** `KQ_AcademicTermRgstrTimelineId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicTermRgstrTimelineId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearnerAccountId

- **Field API Name:** `KQ_LearnerAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearnerAccountId

### KQ_LearnerContactId

- **Field API Name:** `KQ_LearnerContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearnerContactId

### KQ_OpportunityId

- **Field API Name:** `KQ_OpportunityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OpportunityId

### LearnerAccountId

- **Field API Name:** `ssot__LearnerAccountId__c`
- **Data Type:** TEXT
- **Description:** The Account of the person associated with the Academic Term Enrollment.

### LearnerContactId

- **Field API Name:** `ssot__LearnerContactId__c`
- **Data Type:** TEXT
- **Description:** The Contact person associated with the Academic Term Enrollment.

### LearnerLoadNumber

- **Field API Name:** `LearnerLoadNumber__c`
- **Data Type:** DOUBLE
- **Description:** The full time equivalency completed by the course offering participant in the academic judgement of the provider.

### ModeType

- **Field API Name:** `ModeType__c`
- **Data Type:** TEXT
- **Description:** Specifies the mode of study, for example, full time or accelerated.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Academic Term Enrollment.

### OpportunityId

- **Field API Name:** `ssot__OpportunityId__c`
- **Data Type:** TEXT
- **Description:** The Opportunity associated with the Academic Term Enrollment.

### PhdThesisSubmissionDate

- **Field API Name:** `PhdThesisSubmissionDate__c`
- **Data Type:** DATEONLY
- **Description:** The date of the learner's first PhD thesis submission.

### PlacementType

- **Field API Name:** `PlacementType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of placement of the learner.

### PostgraduateResearchLangPct

- **Field API Name:** `PostgraduateResearchLangPct__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the course offering delivered in the postgraduate research language.

### PostgraduateRschLanguageTxt

- **Field API Name:** `PostgraduateRschLanguageTxt__c`
- **Data Type:** TEXT
- **Description:** Specifies the language of postgraduate research.

### ProgramYearNumber

- **Field API Name:** `ProgramYearNumber__c`
- **Data Type:** DOUBLE
- **Description:** The program year. This value is used to track progress.

### Status

- **Field API Name:** `Status__c`
- **Data Type:** TEXT
- **Description:** The most recent status of the learner during the academic term enrollment.

### StatusStartDate

- **Field API Name:** `StatusStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The start date of the learner's most recent status.

### StudentAcademicLevel

- **Field API Name:** `ssot__StudentAcademicLevel__c`
- **Data Type:** TEXT
- **Description:** The student's applicable point in the education process.

### StudyAbroadType

- **Field API Name:** `StudyAbroadType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of study abroad that the learner participated in.

### StudyPhaseType

- **Field API Name:** `StudyPhaseType__c`
- **Data Type:** TEXT
- **Description:** Specifies the study phase of the learner.

### StudyYearClassification

- **Field API Name:** `ssot__StudyYearClassification__c`
- **Data Type:** TEXT
- **Description:** The student's year of study classification.

### SupervisorHesaIdentifier

- **Field API Name:** `SupervisorHesaIdentifier__c`
- **Data Type:** TEXT
- **Description:** The organization supervising the learner's doctoral research when that organization isn't the reporting provider.

### SupervisorPercent

- **Field API Name:** `SupervisorPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the learner's supervision that's attributable to the supervising organization and unit.

### SupervisorUnitType

- **Field API Name:** `SupervisorUnitType__c`
- **Data Type:** TEXT
- **Description:** Specifies the unit of assessment that the learner's supervisor is assigned to.

### TermGradePointAverageNumber

- **Field API Name:** `ssot__TermGradePointAverageNumber__c`
- **Data Type:** DOUBLE
- **Description:** The learner's grade point average for the Academic Term.
