---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8e7096f33e5ff1ce9880f5e93537e1b83c28934ffca10f4694944bbbed1715b
title: Patient Medication Administration DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patientmedicationadministrationdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationadministrationdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1d7a1e0961b3c8174d8d7656d1ab2466c5fc04ef3d02c865c07ec36cea36553
products:
  - Data 360
---
# Patient Medication Administration DMO

## Object Properties

**Object API Name:** `ssot__PatientMedicationAdministration__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceCodeId](#devicecodeid)
- [EndDateTime](#enddatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsSubPotent](#issubpotent)
- [KQ_Id](#kq_id)
- [MedicationId](#medicationid)
- [MedicationRequestId](#medicationrequestid)
- [PatientId](#patientid)
- [RecordedDateTime](#recordeddatetime)
- [StartDateTime](#startdatetime)
- [Status](#status)
- [StatusReasonCodeId](#statusreasoncodeid)
- [SubPotentReasonCodeId](#subpotentreasoncodeid)
- [TypeCodeId](#typecodeid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceCodeId

- **Field API Name:** `ssot__DeviceCodeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EndDateTime

- **Field API Name:** `ssot__EndDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the end date time.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsSubPotent

- **Field API Name:** `ssot__IsSubPotent__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is sub potent (true) or not (false).

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### MedicationId

- **Field API Name:** `ssot__MedicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MedicationRequestId

- **Field API Name:** `ssot__MedicationRequestId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### RecordedDateTime

- **Field API Name:** `ssot__RecordedDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the recorded date time.

### StartDateTime

- **Field API Name:** `ssot__StartDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the start date time.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of this record.

### StatusReasonCodeId

- **Field API Name:** `ssot__StatusReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SubPotentReasonCodeId

- **Field API Name:** `ssot__SubPotentReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TypeCodeId

- **Field API Name:** `ssot__TypeCodeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
