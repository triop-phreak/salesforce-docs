---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce5f86059b7a865e05768f2e86714fbaf170f817a9a4bfe6f5477025fddece34
title: Clinical Encounter Diagnosis DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-clinicalencounterdiagnosisdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdiagnosisdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: af319d06af1226362599496e6ca7be39d6542a7c282dd4e83743d600aac955a2
products:
  - Data 360
---
# Clinical Encounter Diagnosis DMO

## Object Properties

**Object API Name:** `ssot__ClinicalEncounterDiagnosis__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ClinicalEncounterDiagnosisUsageTypeId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.
- **DiagnosisId** has a FOREIGNKEY relationship with the [Patient Medical Procedure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patientmedicalproceduredmo-dmo.md) `Id` field.
- **DiagnosisId** has a FOREIGNKEY relationship with the [Patient Health Condition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-patienthealthconditiondmo-dmo.md) `Id` field.
- **ClinicalEncounterId** has a FOREIGNKEY relationship with the [Clinical Encounter DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-clinicalencounterdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClinicalEncounterDiagnosisUsageTypeId](#clinicalencounterdiagnosisusagetypeid)
- [ClinicalEncounterId](#clinicalencounterid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiagnosisId](#diagnosisid)
- [DiagnosisObject](#diagnosisobject)
- [DiagnosisRankNumber](#diagnosisranknumber)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_ClinicalEncounterDiagnosisUsageTypeId](#kq_clinicalencounterdiagnosisusagetypeid)
- [KQ_ClinicalEncounterId](#kq_clinicalencounterid)
- [KQ_DiagnosisId](#kq_diagnosisid)
- [KQ_Id](#kq_id)
- [Name](#name)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClinicalEncounterDiagnosisUsageTypeId

- **Field API Name:** `ssot__ClinicalEncounterDiagnosisUsageTypeId__c`
- **Data Type:** TEXT
- **Description:** The system-defined code that represents the role the diagnosis plays in context of the encounter.

### ClinicalEncounterId

- **Field API Name:** `ssot__ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** References the parent clinical encounter record the diagnosis belongs to.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiagnosisId

- **Field API Name:** `ssot__DiagnosisId__c`
- **Data Type:** TEXT
- **Description:** References the associated patient health condition or medical procedure relevant to the encounter.

### DiagnosisObject

- **Field API Name:** `ssot__DiagnosisObject__c`
- **Data Type:** TEXT
- **Description:** The object name of the Diagnosis field record id.

### DiagnosisRankNumber

- **Field API Name:** `ssot__DiagnosisRankNumber__c`
- **Data Type:** DOUBLE
- **Description:** The rank of a particular diagnosis among multiple diagnoses for an encounter.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ClinicalEncounterDiagnosis record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_ClinicalEncounterDiagnosisUsageTypeId

- **Field API Name:** `KQ_ClinicalEncounterDiagnosisUsageTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterDiagnosisUsageTypeId

### KQ_ClinicalEncounterId

- **Field API Name:** `KQ_ClinicalEncounterId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ClinicalEncounterId

### KQ_DiagnosisId

- **Field API Name:** `KQ_DiagnosisId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosisId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** A system-generated name for the ClinicalEncounterDiagnosis record.
