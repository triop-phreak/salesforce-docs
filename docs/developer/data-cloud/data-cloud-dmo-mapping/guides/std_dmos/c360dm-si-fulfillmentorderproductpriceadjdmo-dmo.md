---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb41abcabee246d01ee660aea8da0d87a13cb542b99872442189d4fde21b3e2d
title: Fulfillment Order Product Price Adj DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fulfillmentorderproductpriceadjdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderproductpriceadjdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9817abdde5471c7a1e99374a17cffa63dce65ed9899cd9feaf3f513f9aa9b96d
products:
  - Data 360
---
# Fulfillment Order Product Price Adj DMO

## Object Properties

**Object API Name:** `ssot__FulfillmentOrderProductPriceAdj__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **FulfOrderPiceAdjustmentId** has a FOREIGNKEY relationship with the [Fulfillment Order Price Adjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderpriceadjdmo-dmo.md) `Id` field.
- **SalesOrderProductPriceAdjId** has a FOREIGNKEY relationship with the [Sales Order Product Price Adjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductpriceadjustmentdmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **CouponId** has a FOREIGNKEY relationship with the [Coupon DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coupondmo-dmo.md) `Id` field.
- **FulfillmentOrderProductId** has a FOREIGNKEY relationship with the [Fulfillment Order Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderproductdmo-dmo.md) `Id` field.


## Fields

- [AdjustmentAmount](#adjustmentamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CouponId](#couponid)
- [CreatedDate](#createddate)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FulfillmentOrderPriceAdjType](#fulfillmentorderpriceadjtype)
- [FulfillmentOrderProductId](#fulfillmentorderproductid)
- [FulfOrderPiceAdjustmentId](#fulforderpiceadjustmentid)
- [FulfOrderProdItemAdjTypeID](#fulforderproditemadjtypeid)
- [FulfOrderProdtPriceAdjNbrText](#fulforderprodtpriceadjnbrtext)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CouponId](#kq_couponid)
- [KQ_FulfillmentOrderProductId](#kq_fulfillmentorderproductid)
- [KQ_FulfOrderPiceAdjustmentId](#kq_fulforderpiceadjustmentid)
- [KQ_Id](#kq_id)
- [KQ_PromotionId](#kq_promotionid)
- [KQ_SalesOrderProductPriceAdjId](#kq_salesorderproductpriceadjid)
- [Name](#name)
- [PromotionId](#promotionid)
- [ReasonText](#reasontext)
- [SalesOrderProductPriceAdjId](#salesorderproductpriceadjid)
- [TotalAdjustmentAmount](#totaladjustmentamount)
- [TotalAdjustmentTaxAmount](#totaladjustmenttaxamount)

### AdjustmentAmount

- **Field API Name:** `ssot__AdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Required. Amount, not including tax, of the adjustment.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CouponId

- **Field API Name:** `ssot__CouponId__c`
- **Data Type:** TEXT
- **Description:** Coupon associated with the adjustment. This is a One to One (1:1) relationship field. FulfillmentOrderPriceAdjGrps is the relationship name and Coupon is the referenced object. Maximum size is 36 characters.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

### CurrencyCode

- **Field API Name:** `ssot__CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** ISO 4217 code identifying the currency used in the transaction or record.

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
- **Description:** Required. Text description of the adjustment. Maximum size is 255 characters.

### FulfillmentOrderPriceAdjType

- **Field API Name:** `ssot__FulfillmentOrderPriceAdjType__c`
- **Data Type:** TEXT
- **Description:** Defines whether an instance of Fulfillment Order Price Adjustment Group is at the order level or order-product level.

### FulfillmentOrderProductId

- **Field API Name:** `ssot__FulfillmentOrderProductId__c`
- **Data Type:** TEXT
- **Description:** The Fulfillment Order Product being adjusted.

### FulfOrderPiceAdjustmentId

- **Field API Name:** `ssot__FulfOrderPiceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** The Fulfillment Order Price Adjustment that the Fulfillment Order Product Price Adjustment is optionally related and rolls up to.

### FulfOrderProdItemAdjTypeID

- **Field API Name:** `ssot__FulfOrderProdItemAdjTypeID__c`
- **Data Type:** TEXT
- **Description:** Identifies the adjustment as either product-level (line item-level) or order-level (distributed).

### FulfOrderProdtPriceAdjNbrText

- **Field API Name:** `ssot__FulfOrderProdtPriceAdjNbrText__c`
- **Data Type:** TEXT
- **Description:** Autonumber identifier for a Fulfillment Order Product Item Adjustment.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FulfillmentOrderProductPriceAdj record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CouponId

- **Field API Name:** `KQ_CouponId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CouponId

### KQ_FulfillmentOrderProductId

- **Field API Name:** `KQ_FulfillmentOrderProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentOrderProductId

### KQ_FulfOrderPiceAdjustmentId

- **Field API Name:** `KQ_FulfOrderPiceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfOrderPiceAdjustmentId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_SalesOrderProductPriceAdjId

- **Field API Name:** `KQ_SalesOrderProductPriceAdjId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductPriceAdjId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Fulfillment Order Product Item Adjustment.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** Promotion associated with the adjustment. Maximum size is 36 characters.

### ReasonText

- **Field API Name:** `ssot__ReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason description as to why the adjustment was given.

### SalesOrderProductPriceAdjId

- **Field API Name:** `ssot__SalesOrderProductPriceAdjId__c`
- **Data Type:** TEXT
- **Description:** A change to the price of a Sales Order Product that's  made before order fulfillment. A Sales Order Product Price Adjustment may stand-alone, or related to an adjustment that was defined at the overall Sales Order level.

### TotalAdjustmentAmount

- **Field API Name:** `ssot__TotalAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of the adjustment, inclusive of tax. This amount is equal to Amount plus TotalTaxAmount.

### TotalAdjustmentTaxAmount

- **Field API Name:** `ssot__TotalAdjustmentTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Required. Tax on the Amount.
