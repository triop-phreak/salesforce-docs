---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5cce2d5b652201f1a6cbc59674ae0360e2cfe5d82f5ec4e845af26d67c2b968f
title: Job Application Searchable Field DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-jobapplnsearchablefielddmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobapplnsearchablefielddmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 81941382da28c788b3d007b41f307617571f647c5854d9c5c742388045fe2e21
products:
  - Data 360
---
# Job Application Searchable Field DMO

## Object Properties

**Object API Name:** `ssot__JobApplnSearchableField__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.
- **ApplicantAccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **LastEvaluationId** has a FOREIGNKEY relationship with the [Application Review DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationreviewdmo-dmo.md) `Id` field.
- **JobPositionId** has a FOREIGNKEY relationship with the [Job Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositiondmo-dmo.md) `Id` field.
- **RecruitmentPostingId** has a FOREIGNKEY relationship with the [Recruitment Posting DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentpostingdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **RecruitmentRequisitionId** has a FOREIGNKEY relationship with the [Recruitment Requisition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-recruitmentrequisitiondmo-dmo.md) `Id` field.


## Fields

- [ApplicantAccountId](#applicantaccountid)
- [ApplicantEmail](#applicantemail)
- [ApplicantExperienceRange](#applicantexperiencerange)
- [ApplicantName](#applicantname)
- [ApplicantQualificationText](#applicantqualificationtext)
- [ApplicationId](#applicationid)
- [ApplicationName](#applicationname)
- [ApplicationStage](#applicationstage)
- [AppliedDate](#applieddate)
- [CandidateSourceKeyText](#candidatesourcekeytext)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EmploymentOfferStatus](#employmentofferstatus)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobPositionId](#jobpositionid)
- [JobPositionName](#jobpositionname)
- [KQ_ApplicantAccountId](#kq_applicantaccountid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_Id](#kq_id)
- [KQ_JobPositionId](#kq_jobpositionid)
- [KQ_LastEvaluationId](#kq_lastevaluationid)
- [KQ_LocationId](#kq_locationid)
- [KQ_RecruitmentPostingId](#kq_recruitmentpostingid)
- [KQ_RecruitmentRequisitionId](#kq_recruitmentrequisitionid)
- [LastEvaluationDecisionText](#lastevaluationdecisiontext)
- [LastEvaluationId](#lastevaluationid)
- [LastEvaluationName](#lastevaluationname)
- [Latitude](#latitude)
- [LocationId](#locationid)
- [LocationName](#locationname)
- [Longitude](#longitude)
- [Name](#name)
- [RecruitmentPostingId](#recruitmentpostingid)
- [RecruitmentPostingName](#recruitmentpostingname)
- [RecruitmentRequisitionId](#recruitmentrequisitionid)
- [RequisitionIdentifier](#requisitionidentifier)

### ApplicantAccountId

- **Field API Name:** `ssot__ApplicantAccountId__c`
- **Data Type:** TEXT
- **Description:** The account of the job applicant.

### ApplicantEmail

- **Field API Name:** `ssot__ApplicantEmail__c`
- **Data Type:** TEXT
- **Description:** The email address of the job applicant.

### ApplicantExperienceRange

- **Field API Name:** `ssot__ApplicantExperienceRange__c`
- **Data Type:** TEXT
- **Description:** The total work experience of the job applicant. Example:0 to 3, 3 to 8, 8 to 12, 12 to 15, 15+.

### ApplicantName

- **Field API Name:** `ssot__ApplicantName__c`
- **Data Type:** TEXT
- **Description:** The name of the job position associated with the job application.

### ApplicantQualificationText

- **Field API Name:** `ssot__ApplicantQualificationText__c`
- **Data Type:** TEXT
- **Description:** A list of qualifications held by the job applicant.

### ApplicationId

- **Field API Name:** `ssot__ApplicationId__c`
- **Data Type:** TEXT
- **Description:** The application associated with the job application.

### ApplicationName

- **Field API Name:** `ssot__ApplicationName__c`
- **Data Type:** TEXT
- **Description:** The name of the application form associated with the job application.

### ApplicationStage

- **Field API Name:** `ssot__ApplicationStage__c`
- **Data Type:** TEXT
- **Description:** The stage in the approval process of the application associated with the job application.

### AppliedDate

- **Field API Name:** `ssot__AppliedDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the job application was submitted.

### CandidateSourceKeyText

- **Field API Name:** `ssot__CandidateSourceKeyText__c`
- **Data Type:** TEXT
- **Description:** The unique key of the recruitment portal where the job application was submitted.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EmploymentOfferStatus

- **Field API Name:** `ssot__EmploymentOfferStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the employment offer associated with the job application.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this JobApplnSearchableField record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobPositionId

- **Field API Name:** `ssot__JobPositionId__c`
- **Data Type:** TEXT
- **Description:** The job position associated with the job application.

### JobPositionName

- **Field API Name:** `ssot__JobPositionName__c`
- **Data Type:** TEXT
- **Description:** The name of the job position associated with the job application.

### KQ_ApplicantAccountId

- **Field API Name:** `KQ_ApplicantAccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicantAccountId

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_JobPositionId

- **Field API Name:** `KQ_JobPositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for JobPositionId

### KQ_LastEvaluationId

- **Field API Name:** `KQ_LastEvaluationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LastEvaluationId

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_RecruitmentPostingId

- **Field API Name:** `KQ_RecruitmentPostingId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecruitmentPostingId

### KQ_RecruitmentRequisitionId

- **Field API Name:** `KQ_RecruitmentRequisitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RecruitmentRequisitionId

### LastEvaluationDecisionText

- **Field API Name:** `ssot__LastEvaluationDecisionText__c`
- **Data Type:** TEXT
- **Description:** The decision of the latest application form evaluation associated with the job application.

### LastEvaluationId

- **Field API Name:** `ssot__LastEvaluationId__c`
- **Data Type:** TEXT
- **Description:** The latest application form evaluation associated with the job application.

### LastEvaluationName

- **Field API Name:** `ssot__LastEvaluationName__c`
- **Data Type:** TEXT
- **Description:** The name of the latest application form evaluation associated with the job application.

### Latitude

- **Field API Name:** `ssot__Latitude__c`
- **Data Type:** DOUBLE
- **Description:** Latitude of the location.

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The location of the applied job position.

### LocationName

- **Field API Name:** `ssot__LocationName__c`
- **Data Type:** TEXT
- **Description:** The name of the applied job position's location.

### Longitude

- **Field API Name:** `ssot__Longitude__c`
- **Data Type:** DOUBLE
- **Description:** Longitude of the location.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the job application searchable field.

### RecruitmentPostingId

- **Field API Name:** `ssot__RecruitmentPostingId__c`
- **Data Type:** TEXT
- **Description:** The recruitment posting associated with the job application.

### RecruitmentPostingName

- **Field API Name:** `ssot__RecruitmentPostingName__c`
- **Data Type:** TEXT
- **Description:** The name of the recruitment posting associated with the job application.

### RecruitmentRequisitionId

- **Field API Name:** `ssot__RecruitmentRequisitionId__c`
- **Data Type:** TEXT
- **Description:** The recruitment requisition associated with the job application.

### RequisitionIdentifier

- **Field API Name:** `ssot__RequisitionIdentifier__c`
- **Data Type:** TEXT
- **Description:** The name of the recruitment requisition associated with the job application.
