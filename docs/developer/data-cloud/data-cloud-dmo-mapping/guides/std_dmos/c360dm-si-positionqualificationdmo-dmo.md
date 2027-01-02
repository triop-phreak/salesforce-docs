---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38cd7cf8c1d0e172a178de3f87f1ff10acaecdcde6c9dd3308dd20824832904e
title: Position Qualification DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-positionqualificationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-positionqualificationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6fa468efbafd59f63da565247a73592964046bfbbd5573e090b854ca3df70ae6
products:
  - Data 360
---
# Position Qualification DMO

Represents a position-based qualification.
If a job position requires the person who fills it hold a qualification, the qualification requirement is referenced here.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `PositionQualification_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PositionId** has a FOREIGNKEY relationship with the [Position DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-positiondmo-dmo.md) `Id` field.
- **QualificationReferenceRecordId** has a FOREIGNKEY relationship with the [Competency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-competencydmo-dmo.md) `Id` field.
- **QualificationReferenceRecordId** has a FOREIGNKEY relationship with the [Examination DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-examinationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PositionId](#kq_positionid)
- [KQ_QualificationReferenceRecordId](#kq_qualificationreferencerecordid)
- [PositionId](#positionid)
- [QualificationReferenceRecordId](#qualificationreferencerecordid)
- [QualificationReferenceRecordObject](#qualificationreferencerecordobject)
- [RequiredProficiencyLevel](#requiredproficiencylevel)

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

### Id

- **Field API Name:** `Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PositionId

- **Field API Name:** `KQ_PositionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PositionId

### KQ_QualificationReferenceRecordId

- **Field API Name:** `KQ_QualificationReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for QualificationReferenceRecordId

### PositionId

- **Field API Name:** `PositionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### QualificationReferenceRecordId

- **Field API Name:** `QualificationReferenceRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### QualificationReferenceRecordObject

- **Field API Name:** `QualificationReferenceRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the qualification reference record object.

### RequiredProficiencyLevel

- **Field API Name:** `RequiredProficiencyLevel__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the required proficiency level.
