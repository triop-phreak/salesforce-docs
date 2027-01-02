---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 584cfeeed70c80e7558bdd8beb1478aaf15c8bbd630680a758d4e174adb8cf5b
title: Patient Medication Reconciliation DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientmedicationreconciliationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationreconciliationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cdc877eabf56143f4ac335ecafb5abaf0842233c5e01eebb18f89594573565df
products:
  - Data 360
---
# Patient Medication Reconciliation DMO

## Object Properties

**Object API Name:** `ssot__PatientMedicationReconciliation__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PatientId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **ConductedById** has a FOREIGNKEY relationship with the [User DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-userdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ConductedById](#conductedbyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ConductedById](#kq_conductedbyid)
- [KQ_Id](#kq_id)
- [KQ_PatientId](#kq_patientid)
- [Name](#name)
- [PatientId](#patientid)
- [ProcessEndDateTime](#processenddatetime)
- [ProcessStartDateTime](#processstartdatetime)
- [ReconciliationStatus](#reconciliationstatus)
- [SourceSystemModifiedDateTime](#sourcesystemmodifieddatetime)
- [SourceSystemName](#sourcesystemname)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ConductedById

- **Field API Name:** `ssot__ConductedById__c`
- **Data Type:** TEXT
- **Description:** Who conducted the reconcilation(Who started reconciliation process).

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientMedicationReconciliation record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ConductedById

- **Field API Name:** `KQ_ConductedById__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConductedById

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PatientId

- **Field API Name:** `KQ_PatientId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name  of the medication reconciliation.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** Patient against whom the reconcilation record is created.

### ProcessEndDateTime

- **Field API Name:** `ssot__ProcessEndDateTime__c`
- **Data Type:** DATETIME
- **Description:** When Mediation Reconciliation ended.

### ProcessStartDateTime

- **Field API Name:** `ssot__ProcessStartDateTime__c`
- **Data Type:** DATETIME
- **Description:** When Medication Reconciliation started.

### ReconciliationStatus

- **Field API Name:** `ssot__ReconciliationStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the medication reconcialiation.

### SourceSystemModifiedDateTime

- **Field API Name:** `ssot__SourceSystemModifiedDateTime__c`
- **Data Type:** DATETIME
- **Description:** When the record was last modified in the source system where it originated.

### SourceSystemName

- **Field API Name:** `ssot__SourceSystemName__c`
- **Data Type:** TEXT
- **Description:** It is to store external source system name from where the data being imported to salesforce.
