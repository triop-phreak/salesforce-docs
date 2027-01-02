---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 00622b19cf11ff7916beeeb0cf1068299fccd300c54e5352c1e02c9b819675ad
title: Indicator Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-indicatorassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-indicatorassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 370e68ce27167bd07cad5f81e8caee6e7b72c4c0c7e0715d006ba9c7e6e373ee
products:
  - Data 360
---
# Indicator Assignment DMO

## Object Properties

**Object API Name:** `ssot__IndicatorAssignment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ProgramId** has a FOREIGNKEY relationship with the [Program DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-programdmo-dmo.md) `Id` field.
- **OutcomeIntentId** has a FOREIGNKEY relationship with the [Outcome Intent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-outcomeintentdmo-dmo.md) `Id` field.
- **IndicatorDefinitionId** has a FOREIGNKEY relationship with the [Indicator Definition DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-indicatordefinitiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [IndicatorAssignmentStatus](#indicatorassignmentstatus)
- [IndicatorAssignmentType](#indicatorassignmenttype)
- [IndicatorDefinitionId](#indicatordefinitionid)
- [IntendedDirection](#intendeddirection)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_IndicatorDefinitionId](#kq_indicatordefinitionid)
- [KQ_OutcomeIntentId](#kq_outcomeintentid)
- [KQ_ProgramId](#kq_programid)
- [Name](#name)
- [OutcomeIntentId](#outcomeintentid)
- [ProgramId](#programid)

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

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this IndicatorAssignment record. Maximum size is 15 characters.

### IndicatorAssignmentStatus

- **Field API Name:** `ssot__IndicatorAssignmentStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the indicator assignment.

### IndicatorAssignmentType

- **Field API Name:** `ssot__IndicatorAssignmentType__c`
- **Data Type:** TEXT
- **Description:** The object that the indicator assignment measures.

### IndicatorDefinitionId

- **Field API Name:** `ssot__IndicatorDefinitionId__c`
- **Data Type:** TEXT
- **Description:** The indicator definition that's associated with the indicator assignment.

### IntendedDirection

- **Field API Name:** `ssot__IntendedDirection__c`
- **Data Type:** TEXT
- **Description:** The intended direction of the change in behavior, knowledge, skills, status or level of functioning that's detailed in the parent indicator definition.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndicatorDefinitionId

- **Field API Name:** `KQ_IndicatorDefinitionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndicatorDefinitionId

### KQ_OutcomeIntentId

- **Field API Name:** `KQ_OutcomeIntentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OutcomeIntentId

### KQ_ProgramId

- **Field API Name:** `KQ_ProgramId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProgramId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the indicator assignment.

### OutcomeIntentId

- **Field API Name:** `ssot__OutcomeIntentId__c`
- **Data Type:** TEXT
- **Description:** The outcome the indicator assignment measures.

### ProgramId

- **Field API Name:** `ssot__ProgramId__c`
- **Data Type:** TEXT
- **Description:** The program that the indicator assignment measures.
