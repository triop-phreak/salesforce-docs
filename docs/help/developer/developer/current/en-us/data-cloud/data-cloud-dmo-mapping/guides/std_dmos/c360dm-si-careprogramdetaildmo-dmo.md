---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51e0d0c30ed3597707f34e78cf91c863e5392381be2f1502490a3b4766f722ea
title: Care Program Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careprogramdetaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdetaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 961c43edfb2e5eac656d7e1f2a70f42f5ef3cf045778fb1aaeb2a97d626d2ff1
products:
  - Data 360
---
# Care Program Detail DMO

## Object Properties

**Object API Name:** `ssot__CareProgramDetail__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DetailRecordId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **CareProgramId** has a FOREIGNKEY relationship with the [Care Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careprogramdmo-dmo.md) `Id` field.


## Fields

- [CareProgramId](#careprogramid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetailRecordId](#detailrecordid)
- [DetailRecordObject](#detailrecordobject)
- [DetailSubtype](#detailsubtype)
- [DetailType](#detailtype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CareProgramId](#kq_careprogramid)
- [KQ_DetailRecordId](#kq_detailrecordid)
- [KQ_Id](#kq_id)

### CareProgramId

- **Field API Name:** `ssot__CareProgramId__c`
- **Data Type:** TEXT
- **Description:** The parent care program which associated with detail.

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

### DetailRecordId

- **Field API Name:** `ssot__DetailRecordId__c`
- **Data Type:** TEXT
- **Description:** The detail of the specified type, associated with the specified care program.

### DetailRecordObject

- **Field API Name:** `ssot__DetailRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Detail Record field.

### DetailSubtype

- **Field API Name:** `ssot__DetailSubtype__c`
- **Data Type:** TEXT
- **Description:** The subtype of the care program detail.

### DetailType

- **Field API Name:** `ssot__DetailType__c`
- **Data Type:** TEXT
- **Description:** The type of detail specified in the Detail Record field for the specified care program.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareProgramDetail record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CareProgramId

- **Field API Name:** `KQ_CareProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareProgramId

### KQ_DetailRecordId

- **Field API Name:** `KQ_DetailRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DetailRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
