---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a901d6746c29677151b080be5602a272406dfb00063b9573f09e3ab6bd1de53
title: Card Account DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-cardaccountdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-cardaccountdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b7c3615a0830cc19ed44e9b1ffb44766f8d3d7c78603e0c207ae50d9575bce4
products:
  - Data 360
---
# Card Account DMO

## Object Properties

**Object API Name:** `ssot__CardAccount__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FinancialAccountID** has a FOREIGNKEY relationship with the [Financial Account DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-financialaccountdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FinancialAccountID](#financialaccountid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FinancialAccountID](#kq_financialaccountid)
- [KQ_Id](#kq_id)
- [Name](#name)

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
- **Description:** Description of the Card Account.

### FinancialAccountID

- **Field API Name:** `ssot__FinancialAccountID__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CardAccount record. Maximum size is 15 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this CardAccount record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FinancialAccountID

- **Field API Name:** `KQ_FinancialAccountID__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FinancialAccountID

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Card Account.
