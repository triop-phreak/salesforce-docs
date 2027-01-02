---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 47127d030b99bc021f8ef8a9a2deea09d4d06d4efe22fb9ce48e38a023b83663
title: Person Examination DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personexaminationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personexaminationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a56ecc851b6348930c0a4b488a4f966e66a55ebe6c10a4429278dffc7a04eb9b
products:
  - Data 360
---
# Person Examination DMO

## Object Properties

**Object API Name:** `ssot__PersonExamination__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **ParentPersonExaminationId** has a FOREIGNKEY relationship with the [Person Examination DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personexaminationdmo-dmo.md) `Id` field.
- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ExaminationId** has a FOREIGNKEY relationship with the [Examination DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-examinationdmo-dmo.md) `Id` field.
- **ApplicationId** has a FOREIGNKEY relationship with the [Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-applicationdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [AccountId](#accountid)
- [ApplicationId](#applicationid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveFrom](#effectivefrom)
- [EffectiveTo](#effectiveto)
- [ExaminationDate](#examinationdate)
- [ExaminationId](#examinationid)
- [Id](#id)
- [IndividualId](#individualid)
- [InstitutionName](#institutionname)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_AccountId](#kq_accountid)
- [KQ_ApplicationId](#kq_applicationid)
- [KQ_ExaminationId](#kq_examinationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_ParentPersonExaminationId](#kq_parentpersonexaminationid)
- [ParentPersonExaminationId](#parentpersonexaminationid)
- [Result](#result)
- [Score](#score)
- [ScoreType](#scoretype)
- [SubjectName](#subjectname)
- [VerificationDateTime](#verificationdatetime)
- [VerificationStatus](#verificationstatus)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** The Account associated with the Person Examination.

### AccountId

- **Field API Name:** `AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### ApplicationId

- **Field API Name:** `ApplicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### EffectiveFrom

- **Field API Name:** `EffectiveFrom__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective from.

### EffectiveTo

- **Field API Name:** `EffectiveTo__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the effective to.

### ExaminationDate

- **Field API Name:** `ExaminationDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the examination date.

### ExaminationId

- **Field API Name:** `ExaminationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PersonExamination record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Represent the person you are, or is, dealing with using the system.

### InstitutionName

- **Field API Name:** `InstitutionName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the institution name.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_ApplicationId

- **Field API Name:** `KQ_ApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ApplicationId

### KQ_ExaminationId

- **Field API Name:** `KQ_ExaminationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ExaminationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_ParentPersonExaminationId

- **Field API Name:** `KQ_ParentPersonExaminationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentPersonExaminationId

### ParentPersonExaminationId

- **Field API Name:** `ssot__ParentPersonExaminationId__c`
- **Data Type:** TEXT
- **Description:** The parent Person Examination associated with this examination.

### Result

- **Field API Name:** `Result__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the result.

### Score

- **Field API Name:** `Score__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the score. Do not include currency symbols or commas.

### ScoreType

- **Field API Name:** `ssot__ScoreType__c`
- **Data Type:** TEXT
- **Description:** The type of examination score.

### SubjectName

- **Field API Name:** `ssot__SubjectName__c`
- **Data Type:** TEXT
- **Description:** The academic subject associated with the examination.

### VerificationDateTime

- **Field API Name:** `VerificationDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the verification date time.

### VerificationStatus

- **Field API Name:** `VerificationStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the verification status.
