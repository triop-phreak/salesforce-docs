---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7223deda8f29c4e77bd0664e715d9bbce6ab7fbd60e6fae378a0049a8e023bbc
title: Fulfillment Order Price Adjustment Tax DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fulfillmentorderpriceadjtaxdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderpriceadjtaxdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a948c9b94ba4c1cc818fc1fb3c4d702260820e3c3057f703744fd882b39ab4c
products:
  - Data 360
---
# Fulfillment Order Price Adjustment Tax DMO

## Object Properties

**Object API Name:** `ssot__FulfillmentOrderPriceAdjTax__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FulfillmentOrderTaxId** has a FOREIGNKEY relationship with the [Fulfillment Order Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentordertaxdmo-dmo.md) `Id` field.
- **FulfillmentOrderProdPriceAdjId** has a FOREIGNKEY relationship with the [Fulfillment Order Product Price Adj DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderproductpriceadjdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [FulfillmentOrderPriceAdjAmount](#fulfillmentorderpriceadjamount)
- [FulfillmentOrderProdPriceAdjId](#fulfillmentorderprodpriceadjid)
- [FulfillmentOrderTaxId](#fulfillmentordertaxid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_FulfillmentOrderProdPriceAdjId](#kq_fulfillmentorderprodpriceadjid)
- [KQ_FulfillmentOrderTaxId](#kq_fulfillmentordertaxid)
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

### FulfillmentOrderPriceAdjAmount

- **Field API Name:** `ssot__FulfillmentOrderPriceAdjAmount__c`
- **Data Type:** DOUBLE
- **Description:** The calculated amount of an adjustment to the base product tax.

### FulfillmentOrderProdPriceAdjId

- **Field API Name:** `ssot__FulfillmentOrderProdPriceAdjId__c`
- **Data Type:** TEXT
- **Description:** The adjustment upon which the Fulfillment Order Product for which the tax was calculated.

### FulfillmentOrderTaxId

- **Field API Name:** `ssot__FulfillmentOrderTaxId__c`
- **Data Type:** TEXT
- **Description:** A grouping of data and relationships that are common to Fulfillment Order Product Tax and Fulfillment Order Price Adjustment Tax.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FulfillmentOrderPriceAdjTax record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_FulfillmentOrderProdPriceAdjId

- **Field API Name:** `KQ_FulfillmentOrderProdPriceAdjId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentOrderProdPriceAdjId

### KQ_FulfillmentOrderTaxId

- **Field API Name:** `KQ_FulfillmentOrderTaxId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentOrderTaxId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Short name of the Sales Order Product Price Adjustment Tax.
