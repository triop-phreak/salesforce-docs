---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46c2dad1e04fb88296be7e3a8b940d18f6060a9c2976a99ef2edceb8c43cc046
title: Sales Order Product Price Adjustment Tax DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesorderproductpriceadjustmenttaxdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductpriceadjustmenttaxdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8f8e5ba233c2b0c481880a24b60f88d2c8133a107052a2aa0b32eb35139306db
products:
  - Data 360
---
# Sales Order Product Price Adjustment Tax DMO

## Object Properties

**Object API Name:** `ssot__SalesOrderProductPriceAdjustmentTax__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **TaxId** has a FOREIGNKEY relationship with the [Tax DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-taxdmo-dmo.md) `Id` field.
- **SalesOrderProductPriceAdjustmentId** has a FOREIGNKEY relationship with the [Sales Order Product Price Adjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductpriceadjustmentdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_SalesOrderProductPriceAdjustmentId](#kq_salesorderproductpriceadjustmentid)
- [KQ_TaxId](#kq_taxid)
- [Name](#name)
- [SalesOrderProdtPriceAdjTaxAmount](#salesorderprodtpriceadjtaxamount)
- [SalesOrderProductPriceAdjustmentId](#salesorderproductpriceadjustmentid)
- [TaxId](#taxid)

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
- **Description:** Required. A unique, system-generated identifier for this SalesOrderProductPriceAdjustmentTax record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_SalesOrderProductPriceAdjustmentId

- **Field API Name:** `KQ_SalesOrderProductPriceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductPriceAdjustmentId

### KQ_TaxId

- **Field API Name:** `KQ_TaxId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for TaxId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Short name of the Sales Order Product Price Adjustment Tax.

### SalesOrderProdtPriceAdjTaxAmount

- **Field API Name:** `ssot__SalesOrderProdtPriceAdjTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Required. The sales order prodt price adj tax amount for the sales order product price adjustment tax.

### SalesOrderProductPriceAdjustmentId

- **Field API Name:** `ssot__SalesOrderProductPriceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** The adjustment on the Sales Order Product for which the tax was calculated.

### TaxId

- **Field API Name:** `ssot__TaxId__c`
- **Data Type:** TEXT
- **Description:** A charge that's  imposed by a government entity for public purposes. Types are aligned to phases of the process: SalesOrderTax, FulfillmentProductTax and ShipmentProductTax.
