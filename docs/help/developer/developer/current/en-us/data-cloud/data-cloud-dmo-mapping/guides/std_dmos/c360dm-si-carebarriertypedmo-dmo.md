---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa1f3bc036ddf13e4ff323bac607f9278aebfd57527a31960059139073b7417d
title: Care Barrier Type DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carebarriertypedmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carebarriertypedmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3ef425f0e818e509365107d6102cf1ec38dae293d55323809f67bd254af8f0c5
products:
  - Data 360
---
# Care Barrier Type DMO

## Object Properties

**Object API Name:** `ssot__CareBarrierType__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **HealthCareDiagnosisId** has a FOREIGNKEY relationship with the [Healthcare Diagnosis DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-healthcarediagnosisdmo-dmo.md) `Id` field.
- **DiagnosisCodeSetId** has a FOREIGNKEY relationship with the [Code Set DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetdmo-dmo.md) `Id` field.
- **DiagnosisCodeSetBundleId** has a FOREIGNKEY relationship with the [Code Set Bundle DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-codesetbundledmo-dmo.md) `Id` field.


## Fields

- [CareBarrierCodeText](#carebarriercodetext)
- [CareBarrierCodeType](#carebarriercodetype)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [DiagnosisCodeSetBundleId](#diagnosiscodesetbundleid)
- [DiagnosisCodeSetId](#diagnosiscodesetid)
- [HealthCareDiagnosisId](#healthcarediagnosisid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_DiagnosisCodeSetBundleId](#kq_diagnosiscodesetbundleid)
- [KQ_DiagnosisCodeSetId](#kq_diagnosiscodesetid)
- [KQ_HealthCareDiagnosisId](#kq_healthcarediagnosisid)
- [KQ_Id](#kq_id)
- [Name](#name)

### CareBarrierCodeText

- **Field API Name:** `ssot__CareBarrierCodeText__c`
- **Data Type:** TEXT
- **Description:** Medical vocabulary code for the barrier. Maximum size is 255 characters.

### CareBarrierCodeType

- **Field API Name:** `ssot__CareBarrierCodeType__c`
- **Data Type:** TEXT
- **Description:** Medical vocabulary code type for the barrier. Possible values are: - ICD-10-CM - SNOMED CT Maximum size is 15 characters.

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

### Description

- **Field API Name:** `ssot__Description__c`
- **Data Type:** TEXT
- **Description:** Description of the barrier.

### DiagnosisCodeSetBundleId

- **Field API Name:** `ssot__DiagnosisCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** Diagnosis code set bundle associated with the care barrier type.

### DiagnosisCodeSetId

- **Field API Name:** `ssot__DiagnosisCodeSetId__c`
- **Data Type:** TEXT
- **Description:** The diagnosis code set associated with the care barrier type.

### HealthCareDiagnosisId

- **Field API Name:** `ssot__HealthCareDiagnosisId__c`
- **Data Type:** TEXT
- **Description:** The diagnosis code for the barrier. HealthCareDiagnosisId may be deprecated in a future release, so use DiagnosisCodeSetId instead.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CareBarrierType record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Whether this care barrier type is active.

### KQ_DiagnosisCodeSetBundleId

- **Field API Name:** `KQ_DiagnosisCodeSetBundleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosisCodeSetBundleId

### KQ_DiagnosisCodeSetId

- **Field API Name:** `KQ_DiagnosisCodeSetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DiagnosisCodeSetId

### KQ_HealthCareDiagnosisId

- **Field API Name:** `KQ_HealthCareDiagnosisId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for HealthCareDiagnosisId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the care barrier type.
