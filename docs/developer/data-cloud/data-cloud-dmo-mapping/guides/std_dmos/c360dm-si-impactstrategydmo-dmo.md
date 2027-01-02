---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c6ab0510dab962cba2556465e682c398d8bb241735b8f7aa434ace7615a0fe0
title: Impact Strategy DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-impactstrategydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-impactstrategydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 753b37fafcd3f1cd06698564b81dc0dadead021e62f258bb56a3f3c1d0915e87
products:
  - Data 360
---
# Impact Strategy DMO

## Object Properties

**Object API Name:** `ssot__ImpactStrategy__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentImpactStrategyId** has a FOREIGNKEY relationship with the [Impact Strategy DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-impactstrategydmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [ImpactStrategyCategory](#impactstrategycategory)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_ParentImpactStrategyId](#kq_parentimpactstrategyid)
- [Level](#level)
- [Name](#name)
- [ParentImpactStrategyId](#parentimpactstrategyid)
- [Status](#status)
- [Type](#type)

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
- **Description:** Required. A unique, system-generated identifier for this ImpactStrategy record. Maximum size is 15 characters.

### ImpactStrategyCategory

- **Field API Name:** `ssot__ImpactStrategyCategory__c`
- **Data Type:** TEXT
- **Description:** Logical groups around which a program is defined and an around which an impact is to be measured.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentImpactStrategyId

- **Field API Name:** `KQ_ParentImpactStrategyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentImpactStrategyId

### Level

- **Field API Name:** `ssot__Level__c`
- **Data Type:** TEXT
- **Description:** The level or scope of the impact strategy.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the impact strategy.

### ParentImpactStrategyId

- **Field API Name:** `ssot__ParentImpactStrategyId__c`
- **Data Type:** TEXT
- **Description:** The associated parent impact strategy.

### Status

- **Field API Name:** `ssot__Status__c`
- **Data Type:** TEXT
- **Description:** The status of the impact strategy.

### Type

- **Field API Name:** `ssot__Type__c`
- **Data Type:** TEXT
- **Description:** The type of the impact strategy.
