---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f447e3a01ea98695279a9d9769786ed201547a11f7ed894b6b066e4353e84ae
title: Cost Book Entry DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-costbookentrydmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-costbookentrydmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30333f044e2a5dcf43f1f5ad1b7b146667835bc9779d31ae4914ccdd39c8373f
products:
  - Data 360
---
# Cost Book Entry DMO

## Object Properties

**Object API Name:** `ssot__CostBookEntry__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CostBookId** has a FOREIGNKEY relationship with the [Cost Book DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-costbookdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CostAmount](#costamount)
- [CostBookId](#costbookid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EffectiveFromDateTime](#effectivefromdatetime)
- [EffectiveToDateTime](#effectivetodatetime)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CostBookId](#kq_costbookid)
- [KQ_Id](#kq_id)
- [Name](#name)
- [ProductId](#productid)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CostAmount

- **Field API Name:** `ssot__CostAmount__c`
- **Data Type:** DOUBLE
- **Description:** Actual cost incurred to manufacture the given Product.

### CostBookId

- **Field API Name:** `ssot__CostBookId__c`
- **Data Type:** TEXT
- **Description:** Costbook associated with the Product for which cost is defined.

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
- **Description:** Description of the cost model.

### EffectiveFromDateTime

- **Field API Name:** `ssot__EffectiveFromDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time when the Cost model comes into effect.

### EffectiveToDateTime

- **Field API Name:** `ssot__EffectiveToDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time till when the Cost model remains effective.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CostBookEntry record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CostBookId

- **Field API Name:** `KQ_CostBookId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CostBookId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the cost book entry.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The Product for which Cost is defined.
