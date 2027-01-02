---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c5666802816bab2aadb7bf63d9f0f11c2a858bcca1c1c468f7637e7b0ea580b
title: Care Program Enrollee DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramenrolleedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramenrolleedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26698033ef88ea1a1dcba92afa13b63e0b1356a34cd96cf93ce9a4a2f070f14c
products:
  - Data 360
---
# Care Program Enrollee DMO

## Object Properties

**Object API Name:** `ssot__CareProgramEnrollee__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UserId** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.
- **ResearchStudyCandidateId** has a FOREIGNKEY relationship with the [Research Study Candidate DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-researchstudycandidatedmo-dmo.md) `Id` field.
- **PatientId** has a FOREIGNKEY relationship with the [Patient DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientdmo-dmo.md) `Id` field.
- **LeadId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **CareProgramId** has a FOREIGNKEY relationship with the [Care Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **RecommendedGroupId** has a FOREIGNKEY relationship with the [Team DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-teamdmo-dmo.md) `Id` field.
- **CurrentGroupId** has a FOREIGNKEY relationship with the [Team DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-teamdmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CareProgramEnrolleeStatus](#careprogramenrolleestatus)
- [CareProgramId](#careprogramid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CurrentGroupId](#currentgroupid)
- [CurrentGroupObject](#currentgroupobject)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EnrollmentLocationId](#enrollmentlocationid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsPatientInLtrmCareFacility](#ispatientinltrmcarefacility)
- [KQ_AccountId](#kq_accountid)
- [KQ_CareProgramId](#kq_careprogramid)
- [KQ_Id](#kq_id)
- [KQ_LeadId](#kq_leadid)
- [KQ_PatientId](#kq_patientid)
- [KQ_ResearchStudyCandidateId](#kq_researchstudycandidateid)
- [KQ_UserId](#kq_userid)
- [LeadId](#leadid)
- [Name](#name)
- [OptOutPeriodEndDateTime](#optoutperiodenddatetime)
- [OptOutPeriodStartDateTime](#optoutperiodstartdatetime)
- [OptOutReasonType](#optoutreasontype)
- [PatientId](#patientid)
- [RecommendedGroupId](#recommendedgroupid)
- [RecommendedGroupObjectName](#recommendedgroupobjectname)
- [ResearchStudyCandidateId](#researchstudycandidateid)
- [UserId](#userid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** Person account representing the enrollee.

### CareProgramEnrolleeStatus

- **Field API Name:** `ssot__CareProgramEnrolleeStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the enrollee.

### CareProgramId

- **Field API Name:** `ssot__CareProgramId__c`
- **Data Type:** TEXT
- **Description:** Name of the care program.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CurrentGroupId

- **Field API Name:** `ssot__CurrentGroupId__c`
- **Data Type:** TEXT
- **Description:** The record id of the group that the enrollee is currently part of.

### CurrentGroupObject

- **Field API Name:** `ssot__CurrentGroupObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the group record id.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EnrollmentLocationId

- **Field API Name:** `ssot__EnrollmentLocationId__c`
- **Data Type:** TEXT
- **Description:** The service territory where the advanced therapy care program is executed.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareProgramEnrollee record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPatientInLtrmCareFacility

- **Field API Name:** `ssot__IsPatientInLtrmCareFacility__c`
- **Data Type:** TEXT
- **Description:** If true then capture if patient is staying for long term in given care facility.

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CareProgramId

- **Field API Name:** `KQ_CareProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LeadId

- **Field API Name:** `KQ_LeadId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LeadId

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### KQ_ResearchStudyCandidateId

- **Field API Name:** `KQ_ResearchStudyCandidateId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ResearchStudyCandidateId

### KQ_UserId

- **Field API Name:** `KQ_UserId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserId

### LeadId

- **Field API Name:** `ssot__LeadId__c`
- **Data Type:** TEXT
- **Description:** Lead representing the enrollee.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this CareProgramEnrollee record. Maximum size is 255 characters.

### OptOutPeriodEndDateTime

- **Field API Name:** `ssot__OptOutPeriodEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The opt out end date of the patient from the program.

### OptOutPeriodStartDateTime

- **Field API Name:** `ssot__OptOutPeriodStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The opt out start date of the patient from the program.

### OptOutReasonType

- **Field API Name:** `ssot__OptOutReasonType__c`
- **Data Type:** TEXT
- **Description:** The program opt out reason of the patient, For example, Personal, Not Interested.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** Person account representing the enrollee.

### RecommendedGroupId

- **Field API Name:** `ssot__RecommendedGroupId__c`
- **Data Type:** TEXT
- **Description:** The record id of the group that's recoemmended to the enrollee.

### RecommendedGroupObjectName

- **Field API Name:** `ssot__RecommendedGroupObjectName__c`
- **Data Type:** TEXT
- **Description:** The object name of the group record id.

### ResearchStudyCandidateId

- **Field API Name:** `ssot__ResearchStudyCandidateId__c`
- **Data Type:** TEXT
- **Description:** The related Research Study Candidate record of the care program enrollee.

### UserId

- **Field API Name:** `ssot__UserId__c`
- **Data Type:** TEXT
- **Description:** User represeting the enrollee.
