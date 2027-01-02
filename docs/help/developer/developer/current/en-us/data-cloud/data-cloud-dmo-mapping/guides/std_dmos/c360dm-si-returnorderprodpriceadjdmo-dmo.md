---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b9392124d92741d72b1bcdc16ba540df1e832868679ee56cd79064e94108782b
title: Return Order Product Price Adjustment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-returnorderprodpriceadjdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderprodpriceadjdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8498d3700f5f6f23fa697410df1c8f61786226ed2673e8ec8b50594b590c668
products:
  - Data 360
---
# Return Order Product Price Adjustment DMO

## Object Properties

**Object API Name:** `ssot__ReturnOrderProdPriceAdj__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **ReturnOrderProductId** has a FOREIGNKEY relationship with the [Return Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderproductdmo-dmo.md) `Id` field.
- **Promotion** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **SalesOrderProductPriceAdjustmentId** has a FOREIGNKEY relationship with the [Sales Order Product Price Adjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductpriceadjustmentdmo-dmo.md) `Id` field.
- **Coupon** has a FOREIGNKEY relationship with the [Coupon DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coupondmo-dmo.md) `Id` field.


## Fields

- [AdjustmentAmount](#adjustmentamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [Coupon](#coupon)
- [CreatedDate](#createddate)
- [Currency](#currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Coupon](#kq_coupon)
- [KQ_Id](#kq_id)
- [KQ_Promotion](#kq_promotion)
- [KQ_ReturnOrderProductId](#kq_returnorderproductid)
- [KQ_SalesOrderProductPriceAdjustmentId](#kq_salesorderproductpriceadjustmentid)
- [Name](#name)
- [Promotion](#promotion)
- [ReturnOrderProductId](#returnorderproductid)
- [SalesOrderProductPriceAdjustmentId](#salesorderproductpriceadjustmentid)
- [TotalTaxAmount](#totaltaxamount)
- [WithTaxTotalAmount](#withtaxtotalamount)

### AdjustmentAmount

- **Field API Name:** `ssot__AdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount, not including tax, of the adjustment.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### Coupon

- **Field API Name:** `ssot__Coupon__c`
- **Data Type:** TEXT
- **Description:** Coupon Id of coupon applied to this return order.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### Currency

- **Field API Name:** `ssot__Currency__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 currency code associated with the record.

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
- **Description:** Description of the adjustment. Maximum size is 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ReturnOrderProdPriceAdj record. Maximum size is 15 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Coupon

- **Field API Name:** `KQ_Coupon__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Coupon

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_Promotion

- **Field API Name:** `KQ_Promotion__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Promotion

### KQ_ReturnOrderProductId

- **Field API Name:** `KQ_ReturnOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ReturnOrderProductId

### KQ_SalesOrderProductPriceAdjustmentId

- **Field API Name:** `KQ_SalesOrderProductPriceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductPriceAdjustmentId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of the Return Order Product Adjustment.

### Promotion

- **Field API Name:** `ssot__Promotion__c`
- **Data Type:** TEXT
- **Description:** Promotion Id of promotion applied to this return order.

### ReturnOrderProductId

- **Field API Name:** `ssot__ReturnOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Required. ID of the return order line item to which this adjustment applies. This is a relationship field. Maximum size is 15 characters.

### SalesOrderProductPriceAdjustmentId

- **Field API Name:** `ssot__SalesOrderProductPriceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** ID of the order item adjustment line summary associated with the adjustment. This is a One to One (1:1) relationship field. ReturnOrderProdPriceAdjs is the relationship name and Sales Order Product Price Adjustment is the referenced object. Maximum size is 15 characters.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Tax on the Amount.

### WithTaxTotalAmount

- **Field API Name:** `ssot__WithTaxTotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the adjustment, inclusive of tax. This amount is equal to Amount plus TotalTaxAmount.
