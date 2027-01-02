---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e40e0ca7e8db8949940db1fe2c7244485f7ac4266a0063e2c346796c8c445703
title: Clinical Service Request Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-clinicalservicerequestdetaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdetaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e271d63619d4c089d8c648a6b22a551d0e2f2def517e41bafb2f0189b2c1687c
products:
  - Data 360
---
# Clinical Service Request Detail DMO

A detail record linked to a clinical service request, such as a body site, reason reference, based-on reference, or requested location.

## Object Properties

**Object API Name:** `ssot__ClinicalServiceRequestDetail__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DetailRecordId** has a FOREIGNKEY relationship with the [Diagnostic Summary DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-diagnosticsummarydmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **DetailCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **DetailCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ClinicalServiceRequestId** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Medication Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicationrequestdmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Member Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-memberplandmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Patient Registered Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientregistereddevicedmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Care Plan DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careplandmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Specimen DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-specimendmo-dmo.md) `Id` field.
- **DetailRecordId** has a FOREIGNKEY relationship with the [Work Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-worktypedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalServiceRequestDetailType](#clinicalservicerequestdetailtype)
- [ClinicalServiceRequestId](#clinicalservicerequestid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DetailCodeId](#detailcodeid)
- [DetailCodeObject](#detailcodeobject)
- [DetailRecordId](#detailrecordid)
- [DetailRecordObject](#detailrecordobject)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClinicalServiceRequestId](#kq_clinicalservicerequestid)
- [KQ_DetailCodeId](#kq_detailcodeid)
- [KQ_DetailRecordId](#kq_detailrecordid)
- [KQ_Id](#kq_id)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalServiceRequestDetailType

- **Field API Name:** `ssot__ClinicalServiceRequestDetailType__c`
- **Data Type:** TEXT
- **Description:** The relation between the service request and the detail record. Values: BodySite, Reason Reference, BasedOn, Requested Location.

### ClinicalServiceRequestId

- **Field API Name:** `ssot__ClinicalServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** A record of a request for a procedure or diagnostic or other service to be planned, proposed, or performed with or on a patient. Example: 1) Request for Head CT procedure 2) Order for an implant or a CT scan or lipid panel.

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
- **Description:** References a system-generated code related to the parent service record. The referenced code may be a code set, code set bundle, a body site, a reason code, a category, or a location.

### DetailCodeObject

- **Field API Name:** `ssot__DetailCodeObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the detail code record id.

### DetailRecordId

- **Field API Name:** `ssot__DetailRecordId__c`
- **Data Type:** TEXT
- **Description:** References record id related to the parent service record. The referenced code may be a Clinical Service Request, Medication Request, Healthcare Facility, Care Observation, Health Condition.

### DetailRecordObject

- **Field API Name:** `ssot__DetailRecordObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the detail code record id.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClinicalServiceRequestDetail record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClinicalServiceRequestId

- **Field API Name:** `KQ_ClinicalServiceRequestId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalServiceRequestId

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
- **Description:** Name of a Clinical Service Request Detail.
