---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b7b1a7887d077911d81ac2bd74f471b3799ecb68764fe523e5792168b07e891a
title: Learning Course DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learningcoursedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningcoursedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e60c58eb05918563ae14b1c7f1bcb0dda011cb455f28b1a2432758936bff6b3b
products:
  - Data 360
---
# Learning Course DMO

## Object Properties

**Object API Name:** `ssot__LearningCourse__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **LearningId** has a FOREIGNKEY relationship with the [Learning DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningdmo-dmo.md) `Id` field.
- **ProviderId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AttendancePolicyId** has a FOREIGNKEY relationship with the [Attendance Policy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-attendancepolicydmo-dmo.md) `Id` field.


## Fields

- [AcademicLevel](#academiclevel)
- [ActiveFromDate](#activefromdate)
- [ActiveToDate](#activetodate)
- [AttendancePolicyId](#attendancepolicyid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CipCodeText](#cipcodetext)
- [CourseLevelDescription](#courseleveldescription)
- [CourseNumberText](#coursenumbertext)
- [CreditTransferSchemeType](#credittransferschemetype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveryOrgPartnershipType](#deliveryorgpartnershiptype)
- [DeliveryOrgPercent](#deliveryorgpercent)
- [Description](#description)
- [DurationNumber](#durationnumber)
- [DurationUnit](#durationunit)
- [FieldOfStudy](#fieldofstudy)
- [FullTimePercent](#fulltimepercent)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AttendancePolicyId](#kq_attendancepolicyid)
- [KQ_Id](#kq_id)
- [KQ_LearningId](#kq_learningid)
- [KQ_ProviderId](#kq_providerid)
- [LanguageType](#languagetype)
- [LearningId](#learningid)
- [Name](#name)
- [PrimaryDeliveryOrgText](#primarydeliveryorgtext)
- [ProviderId](#providerid)
- [SubjectAbbreviationText](#subjectabbreviationtext)
- [SubjectPercent](#subjectpercent)

### AcademicLevel

- **Field API Name:** `ssot__AcademicLevel__c`
- **Data Type:** TEXT
- **Description:** The applicable point in the education process.

### ActiveFromDate

- **Field API Name:** `ssot__ActiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** Date the Learning framework became active.

### ActiveToDate

- **Field API Name:** `ssot__ActiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** Date the Learning framework became inactive.

### AttendancePolicyId

- **Field API Name:** `AttendancePolicyId__c`
- **Data Type:** TEXT
- **Description:** The Attendance Policy associated with the Learning Course.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CipCodeText

- **Field API Name:** `ssot__CipCodeText__c`
- **Data Type:** TEXT
- **Description:** Classification of Instructional Programming code that identifies the program or field of study.

### CourseLevelDescription

- **Field API Name:** `ssot__CourseLevelDescription__c`
- **Data Type:** TEXT
- **Description:** The general type or level of instruction provided throughout the course.

### CourseNumberText

- **Field API Name:** `ssot__CourseNumberText__c`
- **Data Type:** TEXT
- **Description:** The number that identifies the level of the course and helps organize the course catalog.

### CreditTransferSchemeType

- **Field API Name:** `CreditTransferSchemeType__c`
- **Data Type:** TEXT
- **Description:** Specifies the credit transfer scheme

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeliveryOrgPartnershipType

- **Field API Name:** `DeliveryOrgPartnershipType__c`
- **Data Type:** TEXT
- **Description:** Specifies the type of partnership provided by the delivery organization

### DeliveryOrgPercent

- **Field API Name:** `DeliveryOrgPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the course delivered by the primary organization

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the Learning Course.

### DurationNumber

- **Field API Name:** `ssot__DurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The allocated length of time for completion of the Learning.

### DurationUnit

- **Field API Name:** `ssot__DurationUnit__c`
- **Data Type:** TEXT
- **Description:** The unit of measurement for the length of time for completion.

### FieldOfStudy

- **Field API Name:** `ssot__FieldOfStudy__c`
- **Data Type:** TEXT
- **Description:** The academic subject related to the course of study.

### FullTimePercent

- **Field API Name:** `FullTimePercent__c`
- **Data Type:** DOUBLE
- **Description:** Percentage of a full-time course load

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearningCourse record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Specifies that the Learning framework is active.

### KQ_AttendancePolicyId

- **Field API Name:** `KQ_AttendancePolicyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AttendancePolicyId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_LearningId

- **Field API Name:** `KQ_LearningId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LearningId

### KQ_ProviderId

- **Field API Name:** `KQ_ProviderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProviderId

### LanguageType

- **Field API Name:** `LanguageType__c`
- **Data Type:** TEXT
- **Description:** Specifies the language of the course content

### LearningId

- **Field API Name:** `ssot__LearningId__c`
- **Data Type:** TEXT
- **Description:** Parent of a Learning Course.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learning Course.

### PrimaryDeliveryOrgText

- **Field API Name:** `PrimaryDeliveryOrgText__c`
- **Data Type:** TEXT
- **Description:** Specifies the organization that delivers the course

### ProviderId

- **Field API Name:** `ssot__ProviderId__c`
- **Data Type:** TEXT
- **Description:** The Account of the institution that provides the Learning.

### SubjectAbbreviationText

- **Field API Name:** `ssot__SubjectAbbreviationText__c`
- **Data Type:** TEXT
- **Description:** Abbreviation of the Academic Subject for the course of study. For example, MAT = Mathematics.

### SubjectPercent

- **Field API Name:** `SubjectPercent__c`
- **Data Type:** DOUBLE
- **Description:** The percentage of the course module relevant to a subject
