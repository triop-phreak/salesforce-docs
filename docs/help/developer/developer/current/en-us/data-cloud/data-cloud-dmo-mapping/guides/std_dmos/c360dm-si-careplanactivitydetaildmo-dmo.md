---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d1aae7e5cf7246a8b2c27b8c385c2a49d0730358157e6f2786d789edce1d3f9
title: Care Plan Activity Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-careplanactivitydetaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplanactivitydetaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5581c52f19ece7fff6920fdfba2cd8e8d48bbdaf542c485de258b5596919e1f9
products:
  - Data 360
---
# Care Plan Activity Detail DMO

## Object Properties

**Object API Name:** `ssot__CarePlanActivityDetail__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DetailRecordId** has a FOREIGNKEY relationship with the [Diagnostic Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Healthcare Practitioner Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarepractitionerfacilitydmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Medical Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **CarePlanActivityId** has a FOREIGNKEY relationship with the [Care Plan Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplanactivitydmo-dmo.md) `Id` field.
- **DetailCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **DetailCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.


## Fields

- [CarePlanActivityId](#careplanactivityid)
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
- [KQ_CarePlanActivityId](#kq_careplanactivityid)
- [KQ_DetailCodeId](#kq_detailcodeid)
- [KQ_DetailRecordId](#kq_detailrecordid)
- [KQ_Id](#kq_id)
- [Name](#name)

### CarePlanActivityId

- **Field API Name:** `ssot__CarePlanActivityId__c`
- **Data Type:** TEXT
- **Description:** The parent care plan activity record.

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
- **Description:** The detail record which is associated with care plan activity.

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
- **Description:** Required. A unique, system-generated identifier for this CarePlanActivityDetail record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CarePlanActivityId

- **Field API Name:** `KQ_CarePlanActivityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CarePlanActivityId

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
