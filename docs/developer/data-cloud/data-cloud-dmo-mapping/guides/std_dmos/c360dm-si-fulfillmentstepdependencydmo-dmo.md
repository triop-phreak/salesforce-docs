---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f851e07280d3bae614d17e596e040e148a6050771ab33b2cbb73e4dfd5d2d27
title: Fulfillment Step Dependency DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fulfillmentstepdependencydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentstepdependencydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 353424dfcb73e99a19cf5b8ebeb18faa6f270697f3186e04fb7df0a4f4c6f704
products:
  - Data 360
---
# Fulfillment Step Dependency DMO

## Object Properties

**Object API Name:** `ssot__FulfillmentStepDependency__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DependentStepId** has a FOREIGNKEY relationship with the [Fulfillment Step DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentstepdmo-dmo.md) `Id` field.
- **DependsOnStepId** has a FOREIGNKEY relationship with the [Fulfillment Step DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentstepdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DependentStepId](#dependentstepid)
- [DependsOnStepId](#dependsonstepid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_DependentStepId](#kq_dependentstepid)
- [KQ_DependsOnStepId](#kq_dependsonstepid)
- [KQ_Id](#kq_id)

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

### DependentStepId

- **Field API Name:** `ssot__DependentStepId__c`
- **Data Type:** TEXT
- **Description:** Name of a fulfillment step that depends on this one.

### DependsOnStepId

- **Field API Name:** `ssot__DependsOnStepId__c`
- **Data Type:** TEXT
- **Description:** Name of the fulfillment step that this one depends on. That is, the name of the step that must be executed before this one can run.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FulfillmentStepDependency record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_DependentStepId

- **Field API Name:** `KQ_DependentStepId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DependentStepId

### KQ_DependsOnStepId

- **Field API Name:** `KQ_DependsOnStepId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DependsOnStepId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id
