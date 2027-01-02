---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 605ed9fb96043ff386da5e7525e139f94dfd2cb028ff3683fb00db9698f49079
title: Patient Health Condition Detail DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-patienthealthconditiondetaildmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondetaildmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15306ed963b139d70b0c92e8d029e0c78639211d9f403dc11eb13818679b8066
products:
  - Data 360
---
# Patient Health Condition Detail DMO

## Object Properties

**Object API Name:** `ssot__PatientHealthConditionDetail__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PatientHealthConditionId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **HealthConditionCodeId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **HealthConditionCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HealthConditionCodeId](#healthconditioncodeid)
- [HealthConditionCodeObject](#healthconditioncodeobject)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_HealthConditionCodeId](#kq_healthconditioncodeid)
- [KQ_Id](#kq_id)
- [KQ_PatientHealthConditionId](#kq_patienthealthconditionid)
- [Name](#name)
- [PatientHealthConditionDetailType](#patienthealthconditiondetailtype)
- [PatientHealthConditionId](#patienthealthconditionid)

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

### HealthConditionCodeId

- **Field API Name:** `ssot__HealthConditionCodeId__c`
- **Data Type:** TEXT
- **Description:** Type of Patient Health Condition. Based on HL7 condition-code.Examples: 109006 'Anxiety', and 253005 for 'Sycosis.

### HealthConditionCodeObject

- **Field API Name:** `ssot__HealthConditionCodeObject__c`
- **Data Type:** TEXT
- **Description:** The name of the object for the related health condition code.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PatientHealthConditionDetail record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_HealthConditionCodeId

- **Field API Name:** `KQ_HealthConditionCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthConditionCodeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PatientHealthConditionId

- **Field API Name:** `KQ_PatientHealthConditionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PatientHealthConditionId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a patient health condition detail.

### PatientHealthConditionDetailType

- **Field API Name:** `ssot__PatientHealthConditionDetailType__c`
- **Data Type:** TEXT
- **Description:** The relation between the service request and the detail record. Example values: bodySite, reasonReference, basedOn, requestedLocation.

### PatientHealthConditionId

- **Field API Name:** `ssot__PatientHealthConditionId__c`
- **Data Type:** TEXT
- **Description:** A clinical condition, problem, diagnosis, or other event, situation, issue, or clinical concept that has risen to a level of concern for a patient or group . Examples : heart valve disorder, Acute renal insufficiency, Malignant neoplastic disease.
