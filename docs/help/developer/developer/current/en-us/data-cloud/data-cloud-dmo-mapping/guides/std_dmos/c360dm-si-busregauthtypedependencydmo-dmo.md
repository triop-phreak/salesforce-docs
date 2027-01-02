---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c10772ae77f7f5356f88b26a89543f41539af0654ed611ad004328b8d811fa19
title: Business Reg Auth Type Dependency DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-busregauthtypedependencydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-busregauthtypedependencydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8729bb752e5a75430d98166eec0243d669e88e3f87e23210928a462384d4603
products:
  - Data 360
---
# Business Reg Auth Type Dependency DMO

## Object Properties

**Object API Name:** `ssot__BusRegAuthTypeDependency__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ParentBusRegAuthTypeId** has a FOREIGNKEY relationship with the [Business Regulatory Auth Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessregulatoryauthtypedmo-dmo.md) `Id` field.
- **DependentBusRegAuthTypeId** has a FOREIGNKEY relationship with the [Business Regulatory Auth Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-businessregulatoryauthtypedmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DependentBusRegAuthTypeId](#dependentbusregauthtypeid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DependentBusRegAuthTypeId](#kq_dependentbusregauthtypeid)
- [KQ_Id](#kq_id)
- [KQ_ParentBusRegAuthTypeId](#kq_parentbusregauthtypeid)
- [Name](#name)
- [ParentBusRegAuthTypeId](#parentbusregauthtypeid)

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

### DependentBusRegAuthTypeId

- **Field API Name:** `ssot__DependentBusRegAuthTypeId__c`
- **Data Type:** TEXT
- **Description:** Dependent Business Regulatory Authorization Type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this BusRegAuthTypeDependency record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DependentBusRegAuthTypeId

- **Field API Name:** `KQ_DependentBusRegAuthTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DependentBusRegAuthTypeId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_ParentBusRegAuthTypeId

- **Field API Name:** `KQ_ParentBusRegAuthTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentBusRegAuthTypeId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the business regulatory authorization type dependency.

### ParentBusRegAuthTypeId

- **Field API Name:** `ssot__ParentBusRegAuthTypeId__c`
- **Data Type:** TEXT
- **Description:** Parent Business Regulatory Authorization Type.
