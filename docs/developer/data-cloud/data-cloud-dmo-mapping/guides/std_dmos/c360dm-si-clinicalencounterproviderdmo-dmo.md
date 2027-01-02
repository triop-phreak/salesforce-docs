---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4ef8fde49f12c6b0410f981f2a4543c47cb1ecf004ea88dbeec048c7b61ccd36
title: Clinical Encounter Provider DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-clinicalencounterproviderdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterproviderdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa1184277f332ee37eef12cadcfdce6a828e8a8121ebbd80082f5fb4b5e5b7d9
products:
  - Data 360
---
# Clinical Encounter Provider DMO

## Object Properties

**Object API Name:** `ssot__ClinicalEncounterProvider__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PractitionerId** has a FOREIGNKEY relationship with the [Healthcare Provider DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcareproviderdmo-dmo.md) `Id` field.
- **DurationUOMId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.
- **PractitionerTypeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterId](#clinicalencounterid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DurationNumber](#durationnumber)
- [DurationUOMId](#durationuomid)
- [EndDate](#enddate)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_DurationUOMId](#kq_durationuomid)
- [KQ_Id](#kq_id)
- [KQ_PractitionerId](#kq_practitionerid)
- [KQ_PractitionerTypeId](#kq_practitionertypeid)
- [Name](#name)
- [PractitionerId](#practitionerid)
- [PractitionerTypeId](#practitionertypeid)
- [StartDate](#startdate)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** The parent clinical encounter that the ClinicalEncounterProvider record belongs to.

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
- **Description:** The duration of the performer's participation in the encounter.

### DurationUOMId

- **Field API Name:** `ssot__DurationUOMId__c`
- **Data Type:** TEXT
- **Description:** The unit of time for the Duration field.

### EndDate

- **Field API Name:** `ssot__EndDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the provider's participation in the encounter ended.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClinicalEncounterProvider record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_DurationUOMId

- **Field API Name:** `KQ_DurationUOMId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DurationUOMId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PractitionerId

- **Field API Name:** `KQ_PractitionerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PractitionerId

### KQ_PractitionerTypeId

- **Field API Name:** `KQ_PractitionerTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PractitionerTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The system-generated name of the ClinicalEncounterProvider record.

### PractitionerId

- **Field API Name:** `ssot__PractitionerId__c`
- **Data Type:** TEXT
- **Description:** The person who is performing care in the encounter.

### PractitionerTypeId

- **Field API Name:** `ssot__PractitionerTypeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the role of the practitioner in the encounter. For example, admitter, attender discharger, or escort.

### StartDate

- **Field API Name:** `ssot__StartDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the provider's participation in the encounter started.
