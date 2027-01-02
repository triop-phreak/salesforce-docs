---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd2c199056e97f959e4e50133c52f580079a5cc9fb6c9219ad7bb6747f09520a
title: Outcome Intent DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-outcomeintentdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-outcomeintentdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: becd4ee581e68e32067715a41390f23090d6e4cbdce1f14dcff38c2070cc08ab
products:
  - Data 360
---
# Outcome Intent DMO

## Object Properties

**Object API Name:** `ssot__OutcomeIntent__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [ImpactStrategyId](#impactstrategyid)
- [IntendedDirection](#intendeddirection)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [OutcomeStatus](#outcomestatus)
- [OutcomeTerm](#outcometerm)
- [SourceName](#sourcename)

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
- **Description:** Required. A unique, system-generated identifier for this OutcomeIntent record. Maximum size is 15 characters.

### ImpactStrategyId

- **Field API Name:** `ssot__ImpactStrategyId__c`
- **Data Type:** TEXT
- **Description:** Impact strategy that drives the outcome intent of a program.

### IntendedDirection

- **Field API Name:** `ssot__IntendedDirection__c`
- **Data Type:** TEXT
- **Description:** The intended direction of the change in the behavior.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the outcome.

### OutcomeStatus

- **Field API Name:** `ssot__OutcomeStatus__c`
- **Data Type:** TEXT
- **Description:** The status of the outcome.

### OutcomeTerm

- **Field API Name:** `ssot__OutcomeTerm__c`
- **Data Type:** TEXT
- **Description:** The term for which the outcome is defined.

### SourceName

- **Field API Name:** `ssot__SourceName__c`
- **Data Type:** TEXT
- **Description:** The name of the source that initially defined the outcome.
