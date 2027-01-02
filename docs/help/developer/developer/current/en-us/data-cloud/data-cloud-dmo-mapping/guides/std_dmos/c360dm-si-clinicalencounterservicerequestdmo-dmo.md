---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1006b007e09834b0c8fc3a5cb6ba7ed55fa4933a0e1f8343c2b77f4d7933c38c
title: Clinical Encounter Service Request DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-clinicalencounterservicerequestdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterservicerequestdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9b1cac5375eaf4deccfe4a450b60bb9b89c171ab9831b35ec6b255bda211bdf
products:
  - Data 360
---
# Clinical Encounter Service Request DMO

## Object Properties

**Object API Name:** `ssot__ClinicalEncounterServiceRequest__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ClinicalServiceRequest** has a FOREIGNKEY relationship with the [Clinical Service Request DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalservicerequestdmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [ClinicalServiceRequest](#clinicalservicerequest)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_ClinicalServiceRequest](#kq_clinicalservicerequest)
- [KQ_Id](#kq_id)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** The parent ClinicalEnounter record that this ClinicalEncounterSvcRequest record belongs to.

### ClinicalServiceRequest

- **Field API Name:** `ssot__ClinicalServiceRequest__c`
- **Data Type:** TEXT
- **Description:** The service request that the encounter is based on.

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
- **Description:** Required. A unique, system-generated identifier for this ClinicalEncounterServiceRequest record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_ClinicalServiceRequest

- **Field API Name:** `KQ_ClinicalServiceRequest__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalServiceRequest

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The system-generated name of the clinical encounter service request record.
