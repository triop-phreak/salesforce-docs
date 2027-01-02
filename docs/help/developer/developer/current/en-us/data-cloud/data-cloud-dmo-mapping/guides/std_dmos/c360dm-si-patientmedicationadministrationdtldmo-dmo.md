---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90bc318e6b466cc6b400463826e0efad716948d066607c596215c472c3df371f
title: Patient Medication Administration Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientmedicationadministrationdtldmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationadministrationdtldmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddee2a81025c0d5176b0b38d650e3d1eff3e6a2d7f8f7fc4e4a2237b7e50613f
products:
  - Data 360
---
# Patient Medication Administration Detail DMO

## Object Properties

**Object API Name:** `ssot__PatientMedicationAdministrationDtl__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetailCodeId](#detailcodeid)
- [DetailRecordId](#detailrecordid)
- [DetailRecordObject](#detailrecordobject)
- [DetailType](#detailtype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [PatientMedicationAdministrationId](#patientmedicationadministrationid)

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
- **Description:** A unique, system-generated identifier for this record.

### DetailRecordId

- **Field API Name:** `ssot__DetailRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DetailRecordObject

- **Field API Name:** `ssot__DetailRecordObject__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the detail record object.

### DetailType

- **Field API Name:** `ssot__DetailType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the detail type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### PatientMedicationAdministrationId

- **Field API Name:** `ssot__PatientMedicationAdministrationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
