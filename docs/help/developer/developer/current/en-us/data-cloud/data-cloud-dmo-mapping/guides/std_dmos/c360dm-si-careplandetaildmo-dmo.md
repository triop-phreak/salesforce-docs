---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e8d9c6f7c5a0e492f193115a5c8b49bd5624b2ec1e53a01315d1182546b2e93
title: Care Plan Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careplandetaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandetaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71477a82d13a572bb1903cd5c355fb26288ee02a10ca473dfafde449f2a4c78e
products:
  - Data 360
---
# Care Plan Detail DMO

## Object Properties

**Object API Name:** `ssot__CarePlanDetail__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DetailRecordId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Registered Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientregistereddevicedmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **DetailCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **CarePlanId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **DetailCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.


## Fields

- [CarePlanId](#careplanid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetailCodeId](#detailcodeid)
- [DetailCodeObject](#detailcodeobject)
- [DetailRecordId](#detailrecordid)
- [DetailRecordObject](#detailrecordobject)
- [DetailType](#detailtype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CarePlanId](#kq_careplanid)
- [KQ_DetailCodeId](#kq_detailcodeid)
- [KQ_DetailRecordId](#kq_detailrecordid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PriorityType](#prioritytype)

### CarePlanId

- **Field API Name:** `ssot__CarePlanId__c`
- **Data Type:** TEXT
- **Description:** The parent care plan record.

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

### DetailCodeId

- **Field API Name:** `ssot__DetailCodeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents additional information associated to a care plan.

### DetailCodeObject

- **Field API Name:** `ssot__DetailCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Detail Code field record.

### DetailRecordId

- **Field API Name:** `ssot__DetailRecordId__c`
- **Data Type:** TEXT
- **Description:** The detail record which is associated with care plan.

### DetailRecordObject

- **Field API Name:** `ssot__DetailRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Detail Record field record.

### DetailType

- **Field API Name:** `ssot__DetailType__c`
- **Data Type:** TEXT
- **Description:** The type of detail record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CarePlanDetail record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CarePlanId

- **Field API Name:** `KQ_CarePlanId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanId

### KQ_DetailCodeId

- **Field API Name:** `KQ_DetailCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DetailCodeId

### KQ_DetailRecordId

- **Field API Name:** `KQ_DetailRecordId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DetailRecordId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the detail record.

### PriorityType

- **Field API Name:** `ssot__PriorityType__c`
- **Data Type:** TEXT
- **Description:** The priority of the detail record.
