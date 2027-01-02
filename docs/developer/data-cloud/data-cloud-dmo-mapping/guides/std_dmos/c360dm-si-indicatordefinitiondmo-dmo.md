---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ef2f5ab2fd32230c86c121e4de945a5ce47e9cdd98d3549c66d0e3a71bb7977
title: Indicator Definition DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-indicatordefinitiondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-indicatordefinitiondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39b5bdfde17207fca716e846621810c1028ba99ea3ddb99d426fb7ebb181d674
products:
  - Data 360
---
# Indicator Definition DMO

## Object Properties

**Object API Name:** `ssot__IndicatorDefinition__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UnitOfMeasureId** has a FOREIGNKEY relationship with the [Unit of Measure DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-unitofmeasuredmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FlowDefinitionApiName](#flowdefinitionapiname)
- [Id](#id)
- [IndicatorCategory](#indicatorcategory)
- [IndicatorDefinitionStatus](#indicatordefinitionstatus)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_UnitOfMeasureId](#kq_unitofmeasureid)
- [Name](#name)
- [UnitOfMeasureId](#unitofmeasureid)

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

### FlowDefinitionApiName

- **Field API Name:** `ssot__FlowDefinitionApiName__c`
- **Data Type:** TEXT
- **Description:** The API name of the flow definition associated with this indicator definition.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this IndicatorDefinition record. Maximum size is 15 characters.

### IndicatorCategory

- **Field API Name:** `ssot__IndicatorCategory__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the indicator category.

### IndicatorDefinitionStatus

- **Field API Name:** `ssot__IndicatorDefinitionStatus__c`
- **Data Type:** TEXT
- **Description:** The status if the indicator definition.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_UnitOfMeasureId

- **Field API Name:** `KQ_UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UnitOfMeasureId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The name of the indicator definition.

### UnitOfMeasureId

- **Field API Name:** `ssot__UnitOfMeasureId__c`
- **Data Type:** TEXT
- **Description:** The unit of measure for the target, baseline, and result values that are associated with this indicator definition.
