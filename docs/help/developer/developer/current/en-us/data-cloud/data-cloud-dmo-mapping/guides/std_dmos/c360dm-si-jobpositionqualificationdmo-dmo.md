---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86866c3a80069833e53aa961fbf1af6c83e422428266d7ab9a469c4bfa181160
title: Job Position Qualification DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-jobpositionqualificationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositionqualificationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b7ce9a8a1c77301816afe17b0d4f8f6a2da0ad1eb0aec314d26e941457db4ec
products:
  - Data 360
---
# Job Position Qualification DMO

Represents a job position qualification. 
Eg: Park Cleanup Leader with qualificationreference of First Aid and qualification level of 1 and proficiency level as Beginner

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `JobPositionQualification_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **JobPositionId** has a FOREIGNKEY relationship with the [Job Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-jobpositiondmo-dmo.md) `Id` field.
- **QualificationReferenceRecordId** has a FOREIGNKEY relationship with the [Competency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-competencydmo-dmo.md) `Id` field.
- **QualificationReferenceRecordId** has a FOREIGNKEY relationship with the [Examination DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-examinationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [JobPositionId](#jobpositionid)
- [KQ_Id](#kq_id)
- [KQ_JobPositionId](#kq_jobpositionid)
- [KQ_QualificationReferenceRecordId](#kq_qualificationreferencerecordid)
- [ProficiencyLevel](#proficiencylevel)
- [QualificationLevel](#qualificationlevel)
- [QualificationReferenceRecordId](#qualificationreferencerecordid)
- [QualificationReferenceRecordObject](#qualificationreferencerecordobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `Description__c`
- **Data Type:** TEXT
- **Description:** Description of this record.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### JobPositionId

- **Field API Name:** `JobPositionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_JobPositionId

- **Field API Name:** `KQ_JobPositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for JobPositionId

### KQ_QualificationReferenceRecordId

- **Field API Name:** `KQ_QualificationReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for QualificationReferenceRecordId

### ProficiencyLevel

- **Field API Name:** `ProficiencyLevel__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the proficiency level.

### QualificationLevel

- **Field API Name:** `QualificationLevel__c`
- **Data Type:** DOUBLE
- **Description:** The level of qualification level for this record.

### QualificationReferenceRecordId

- **Field API Name:** `QualificationReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### QualificationReferenceRecordObject

- **Field API Name:** `QualificationReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the qualification reference record object.
