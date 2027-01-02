---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3bad2f2e871d08c5730e1d5b6eee041ab7596236c7e2d0a5840c9d36874d270
title: Patient Medication Statement Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientmedicationstatementdetaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdetaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95adf6d230e06c55a5134f2fbad75759e16eeb3500e7f0c448369cff8ae3dd62
products:
  - Data 360
---
# Patient Medication Statement Detail DMO

## Object Properties

**Object API Name:** `ssot__PatientMedicationStatementDetail__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Medication Dispense DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationdispensedmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Medical Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Diagnostic Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **DetailCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **DetailCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Medication Statement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationstatementdmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Medication Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.md) `Id` field.


## Fields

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
- [KQ_DetailCodeId](#kq_detailcodeid)
- [KQ_DetailRecordId](#kq_detailrecordid)
- [KQ_Id](#kq_id)
- [MedicationStatementId](#medicationstatementid)
- [Name](#name)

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
- **Description:** Code of medication statement detail.

### DetailCodeObject

- **Field API Name:** `ssot__DetailCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Detail Code field record.

### DetailRecordId

- **Field API Name:** `ssot__DetailRecordId__c`
- **Data Type:** TEXT
- **Description:** Domain context of details record.

### DetailRecordObject

- **Field API Name:** `ssot__DetailRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the detail record field.

### DetailType

- **Field API Name:** `ssot__DetailType__c`
- **Data Type:** TEXT
- **Description:** Type of medication statement detail.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientMedicationStatementDetail record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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

### MedicationStatementId

- **Field API Name:** `ssot__MedicationStatementId__c`
- **Data Type:** TEXT
- **Description:** Patient against whom the Medication statement child record is created.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the patient medication statement detail.
