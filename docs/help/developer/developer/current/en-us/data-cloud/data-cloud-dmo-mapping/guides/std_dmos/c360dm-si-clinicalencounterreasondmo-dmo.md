---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b01fb48805af4f78f60e33bfac76a1ac8d84b21eb96b4c00ee9dbe4861342853
title: Clinical Encounter Reason DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-clinicalencounterreasondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterreasondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb8fa6446228731f188a9bc9cdc033d8d7e75a16b420e346d5e9d3e9cfe3e473
products:
  - Data 360
---
# Clinical Encounter Reason DMO

The reason associated with a clinical encounter.

## Object Properties

**Object API Name:** `ssot__ClinicalEncounterReason__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReasonCodeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ReasonReferenceId** has a FOREIGNKEY relationship with the [Patient Medical Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.md) `Id` field.
- **ReasonReferenceId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **ReasonReferenceId** has a FOREIGNKEY relationship with the [Care Observation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-careobservationdmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ReasonCodeId](#kq_reasoncodeid)
- [KQ_ReasonReferenceId](#kq_reasonreferenceid)
- [Name](#name)
- [ReasonCodeId](#reasoncodeid)
- [ReasonReferenceId](#reasonreferenceid)
- [ReasonReferenceObject](#reasonreferenceobject)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the clinical encounter associated with the reason.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** A free-text description of the reason for the clinical encounter.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClinicalEncounterReason record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ReasonCodeId

- **Field API Name:** `KQ_ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReasonCodeId

### KQ_ReasonReferenceId

- **Field API Name:** `KQ_ReasonReferenceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReasonReferenceId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the clinical encounter reason record.

### ReasonCodeId

- **Field API Name:** `ssot__ReasonCodeId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the code set bundle that represents the reason for the clinical encounter.

### ReasonReferenceId

- **Field API Name:** `ssot__ReasonReferenceId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier of the care observation, patient health condition, or patient medical procedure referenced as the reason for the clinical encounter.

### ReasonReferenceObject

- **Field API Name:** `ssot__ReasonReferenceObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the reason reference field record.
