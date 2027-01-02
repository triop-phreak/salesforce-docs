---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4633b47dd71017e14d31d227d4c4cddd61d54acc1c4a6c0e7b63c4acffe69862
title: Care Barrier DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-carebarrier2dmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carebarrier2dmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 636ff56c3bc5d06b58c0b2151b66c7565cc535f11cc16ca85b1cc294df92f86e
products:
  - Data 360
---
# Care Barrier DMO

## Object Properties

**Object API Name:** `ssot__CareBarrier2__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **AccountId** has a FOREIGNKEY relationship with the [Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **CareBarrierTypeId** has a FOREIGNKEY relationship with the [Care Barrier Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-carebarriertypedmo-dmo.md) `Id` field.


## Fields

- [AccountId](#accountid)
- [CareBarrierPriority](#carebarrierpriority)
- [CareBarrierStatus](#carebarrierstatus)
- [CareBarrierTypeId](#carebarriertypeid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveFromDate](#effectivefromdate)
- [EffectiveToDate](#effectivetodate)
- [HealthConditionDefinitionId](#healthconditiondefinitionid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsActive](#isactive)
- [KQ_AccountId](#kq_accountid)
- [KQ_CareBarrierTypeId](#kq_carebarriertypeid)
- [KQ_CaseId](#kq_caseid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [PatientId](#patientid)
- [SurveyResponseId](#surveyresponseid)

### AccountId

- **Field API Name:** `ssot__AccountId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Account record.

### CareBarrierPriority

- **Field API Name:** `ssot__CareBarrierPriority__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the care barrier priority.

### CareBarrierStatus

- **Field API Name:** `ssot__CareBarrierStatus__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the care barrier status.

### CareBarrierTypeId

- **Field API Name:** `ssot__CareBarrierTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Case record.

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
- **Description:** Description of this record.

### EffectiveFromDate

- **Field API Name:** `ssot__EffectiveFromDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective from date in the YYYY-MM-DD format.

### EffectiveToDate

- **Field API Name:** `ssot__EffectiveToDate__c`
- **Data Type:** DATEONLY
- **Description:** Calendar date representing the effective to date in the YYYY-MM-DD format.

### HealthConditionDefinitionId

- **Field API Name:** `ssot__HealthConditionDefinitionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsActive

- **Field API Name:** `ssot__IsActive__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether this record is active (true) or not (false).

### KQ_AccountId

- **Field API Name:** `KQ_AccountId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountId

### KQ_CareBarrierTypeId

- **Field API Name:** `KQ_CareBarrierTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CareBarrierTypeId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### PatientId

- **Field API Name:** `ssot__PatientId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SurveyResponseId

- **Field API Name:** `ssot__SurveyResponseId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
