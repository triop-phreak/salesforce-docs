---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50969755e8e07da4f988d746dfca5dfa956f164d87649902ddc85ba9a87e42d6
title: Learning Achievement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-learningachievementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-learningachievementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29a1a4a09a87d6a8d9618a0eb47d01fe9421337f7e04089acbbf7468a14a5dd5
products:
  - Data 360
---
# Learning Achievement DMO

## Object Properties

**Object API Name:** `ssot__LearningAchievement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **IssuerId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **AcademicCredentialId** has a FOREIGNKEY relationship with the [Academic Credential DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-academiccredentialdmo-dmo.md) `Id` field.


## Fields

- [AbbreviationText](#abbreviationtext)
- [AcademicCredentialId](#academiccredentialid)
- [AcademicLevel](#academiclevel)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FieldOfStudy](#fieldofstudy)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IssuerId](#issuerid)
- [KQ_AcademicCredentialId](#kq_academiccredentialid)
- [KQ_Id](#kq_id)
- [KQ_IssuerId](#kq_issuerid)
- [Name](#name)
- [RecordType](#recordtype)
- [SpecializationText](#specializationtext)

### AbbreviationText

- **Field API Name:** `ssot__AbbreviationText__c`
- **Data Type:** TEXT
- **Description:** Short name for a Learning Achievement.

### AcademicCredentialId

- **Field API Name:** `ssot__AcademicCredentialId__c`
- **Data Type:** TEXT
- **Description:** The academic credential that's associated with the learning achievement.

### AcademicLevel

- **Field API Name:** `ssot__AcademicLevel__c`
- **Data Type:** TEXT
- **Description:** The applicable point in the education process.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of a Learning Achievement.

### FieldOfStudy

- **Field API Name:** `ssot__FieldOfStudy__c`
- **Data Type:** TEXT
- **Description:** The academic subject related to the course of study.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this LearningAchievement record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IssuerId

- **Field API Name:** `ssot__IssuerId__c`
- **Data Type:** TEXT
- **Description:** The institution that grants the Credential.

### KQ_AcademicCredentialId

- **Field API Name:** `KQ_AcademicCredentialId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AcademicCredentialId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IssuerId

- **Field API Name:** `KQ_IssuerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IssuerId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the Learning Achievement.

### RecordType

- **Field API Name:** `ssot__RecordType__c`
- **Data Type:** TEXT
- **Description:** The record type of the Learning Achievement.

### SpecializationText

- **Field API Name:** `ssot__SpecializationText__c`
- **Data Type:** TEXT
- **Description:** Narrows the category, subject, area of study, discipline, or general branch of knowledge that the achievement was awarded for.
