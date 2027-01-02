---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15d23942f154a2b81c3aa6d9ed081ee1a1ff16b387dad55313be1a7a0dd6fa27
title: Impact Strategy Assignment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-impactstrategyassignmentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-impactstrategyassignmentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa651b44939f57cda8834444ece3c5aff6d66f7b638bd785b1adc31d05785e35
products:
  - Data 360
---
# Impact Strategy Assignment DMO

## Object Properties

**Object API Name:** `ssot__ImpactStrategyAssignment__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **OutcomeId** has a FOREIGNKEY relationship with the [Outcome Intent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-outcomeintentdmo-dmo.md) `Id` field.
- **ImpactStrategyId** has a FOREIGNKEY relationship with the [Impact Strategy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-impactstrategydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [ImpactStrategyId](#impactstrategyid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ImpactStrategyId](#kq_impactstrategyid)
- [KQ_OutcomeId](#kq_outcomeid)
- [Name](#name)
- [OutcomeId](#outcomeid)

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
- **Description:** A unique, system-generated identifier for this ImpactStrategyAssignment record. Maximum size is 15 characters.

### ImpactStrategyId

- **Field API Name:** `ssot__ImpactStrategyId__c`
- **Data Type:** TEXT
- **Description:** The impact strategy associated with this impact strategy assignment.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ImpactStrategyId

- **Field API Name:** `KQ_ImpactStrategyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ImpactStrategyId

### KQ_OutcomeId

- **Field API Name:** `KQ_OutcomeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OutcomeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The unique number of the impact strategy assignment.

### OutcomeId

- **Field API Name:** `ssot__OutcomeId__c`
- **Data Type:** TEXT
- **Description:** The outcome associated with this impact strategy assignment.
