---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ab9830637f48df6b605503786c1c9de961981ecefc6f35ca777b1c787c069ba3
title: Clinical Encounter Facility DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-clinicalencounterfacilitydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterfacilitydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a1f267c2893d638651c4a6007b38625f5b0bea7353437d825214ac5bb32eb1fa
products:
  - Data 360
---
# Clinical Encounter Facility DMO

## Object Properties

**Object API Name:** `ssot__ClinicalEncounterFacility__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FacilityTypeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **FacilityId** has a FOREIGNKEY relationship with the [Healthcare Facility DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarefacilitydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterFacilityStatus](#clinicalencounterfacilitystatus)
- [ClinicalEncounterId](#clinicalencounterid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DurationNumber](#durationnumber)
- [DurationUOM](#durationuom)
- [EndDate](#enddate)
- [FacilityId](#facilityid)
- [FacilityTypeId](#facilitytypeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_FacilityId](#kq_facilityid)
- [KQ_FacilityTypeId](#kq_facilitytypeid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [StartDate](#startdate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterFacilityStatus

- **Field API Name:** `ssot__ClinicalEncounterFacilityStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the patient's presence at the facility in the context of the patient's encounter.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** The parent clinical encounter that the clinical encounter facility record is related to,

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DurationNumber

- **Field API Name:** `ssot__DurationNumber__c`
- **Data Type:** DOUBLE
- **Description:** The duration of time that the patient was present at the facility.

### DurationUOM

- **Field API Name:** `ssot__DurationUOM__c`
- **Data Type:** TEXT
- **Description:** The unit of time for the Duration field.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** The end date and time of the patient's time at the facility during the encounter.

### FacilityId

- **Field API Name:** `ssot__FacilityId__c`
- **Data Type:** TEXT
- **Description:** The healthcare facility where the encounter occurred.

### FacilityTypeId

- **Field API Name:** `ssot__FacilityTypeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the type of the facility, in the context of its physical structure.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClinicalEncounterFacility record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_FacilityId

- **Field API Name:** `KQ_FacilityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FacilityId

### KQ_FacilityTypeId

- **Field API Name:** `KQ_FacilityTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FacilityTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The system-generated name of the ClinicalEncounterFacility record.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** The start date and time of the patient's time at the facility during the encounter.
