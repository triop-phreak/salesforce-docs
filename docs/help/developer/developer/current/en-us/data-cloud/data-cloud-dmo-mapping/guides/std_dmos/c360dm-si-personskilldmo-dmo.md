---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1535815a66942ddf0efe694b07f9102e3fdb46b5f2bac4316705091fd7da0d77
title: Person Skill DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-personskilldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personskilldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8b5c31b953ab9e2dcf71abef09858cc5c7e8c99235d9fe6b4ab19a10163511f
products:
  - Data 360
---
# Person Skill DMO

## Object Properties

**Object API Name:** `ssot__PersonSkill__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PersonId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **PersonId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **SkillId** has a FOREIGNKEY relationship with the [Skill DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-skilldmo-dmo.md) `Id` field.
- **PersonId** has a FOREIGNKEY relationship with the [Employee DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-employeedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EffectiveEndDate](#effectiveenddate)
- [EffectiveStartDate](#effectivestartdate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PersonId](#kq_personid)
- [KQ_SkillId](#kq_skillid)
- [Name](#name)
- [PersonId](#personid)
- [PersonObject](#personobject)
- [PersonSkillProficiencyLevel](#personskillproficiencylevel)
- [PersonSkillVerificationStatus](#personskillverificationstatus)
- [SkillId](#skillid)
- [VerificationDate](#verificationdate)
- [VerificationSummary](#verificationsummary)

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

### EffectiveEndDate

- **Field API Name:** `ssot__EffectiveEndDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the compentency is no longer effective for the person.

### EffectiveStartDate

- **Field API Name:** `ssot__EffectiveStartDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the competency is effective for the person.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PersonSkill record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PersonId

- **Field API Name:** `KQ_PersonId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonId

### KQ_SkillId

- **Field API Name:** `KQ_SkillId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SkillId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the person skill.

### PersonId

- **Field API Name:** `ssot__PersonId__c`
- **Data Type:** TEXT
- **Description:** The person associated with the person skill.

### PersonObject

- **Field API Name:** `ssot__PersonObject__c`
- **Data Type:** TEXT
- **Description:** The name of the referenced object for person. For example, Account, AccountContact.

### PersonSkillProficiencyLevel

- **Field API Name:** `ssot__PersonSkillProficiencyLevel__c`
- **Data Type:** TEXT
- **Description:** The person's level of proficiency in the competency. For example, Beginner, Intermediate, Advanced, Expert.

### PersonSkillVerificationStatus

- **Field API Name:** `ssot__PersonSkillVerificationStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the competency's verification for the person. For example, Pending Verification, Under Review, Partially Verified, Verified, Rejected.

### SkillId

- **Field API Name:** `ssot__SkillId__c`
- **Data Type:** TEXT
- **Description:** The competency associated with the person competency.

### VerificationDate

- **Field API Name:** `ssot__VerificationDate__c`
- **Data Type:** DATEONLY
- **Description:** The date when the competency was verified for the person.

### VerificationSummary

- **Field API Name:** `ssot__VerificationSummary__c`
- **Data Type:** TEXT
- **Description:** The details and conclusions from the verification of the competency for the person.
