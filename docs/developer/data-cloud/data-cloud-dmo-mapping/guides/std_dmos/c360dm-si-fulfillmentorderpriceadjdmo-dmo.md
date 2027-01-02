---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd49f8fc48b0c64543ea151d72065198417aa1b9a4fa8aab401df8c8220e5c58
title: Fulfillment Order Price Adjustment DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-fulfillmentorderpriceadjdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderpriceadjdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b69545466cc64b9a10a3200cf564b7296d522290fbb1e6e6e26092ff8ef53ee9
products:
  - Data 360
---
# Fulfillment Order Price Adjustment DMO

## Object Properties

**Object API Name:** `ssot__FulfillmentOrderPriceAdj__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **CouponId** has a FOREIGNKEY relationship with the [Coupon DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coupondmo-dmo.md) `Id` field.
- **FulfillmentOrderId** has a FOREIGNKEY relationship with the [Fulfillment Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-fulfillmentorderdmo-dmo.md) `Id` field.


## Fields

- [AdjustmentAmount](#adjustmentamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CouponId](#couponid)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [FulfillmentOrderId](#fulfillmentorderid)
- [FulfillmentOrderPriceAdjType](#fulfillmentorderpriceadjtype)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_CouponId](#kq_couponid)
- [KQ_FulfillmentOrderId](#kq_fulfillmentorderid)
- [KQ_Id](#kq_id)
- [KQ_PromotionId](#kq_promotionid)
- [Name](#name)
- [PromotionId](#promotionid)
- [ReasonText](#reasontext)
- [TotalAdjustmentTaxAmount](#totaladjustmenttaxamount)

### AdjustmentAmount

- **Field API Name:** `ssot__AdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The order-level adjustment amount. If the adjustment is distributed, then a portion of this amount also exists in Fulfillment Order Product Price Adjustment, for each Fulfillment Order Product.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CouponId

- **Field API Name:** `ssot__CouponId__c`
- **Data Type:** TEXT
- **Description:** A discount coupon which is used to calculate the adjustment.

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
- **Description:** Description of a Fulfillment Order Price Adjustment Group.

### FulfillmentOrderId

- **Field API Name:** `ssot__FulfillmentOrderId__c`
- **Data Type:** TEXT
- **Description:** The Fulfillment Order for which an order-level, distributed adjustment was calculated.

### FulfillmentOrderPriceAdjType

- **Field API Name:** `ssot__FulfillmentOrderPriceAdjType__c`
- **Data Type:** TEXT
- **Description:** Defines whether an instance of Fulfillment Order Price Adjustment Group is at the order level or order-product level.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this FulfillmentOrderPriceAdj record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_CouponId

- **Field API Name:** `KQ_CouponId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CouponId

### KQ_FulfillmentOrderId

- **Field API Name:** `KQ_FulfillmentOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for FulfillmentOrderId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Name of a Fulfillment Order Price Adjustment.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** A promotion that provides discounts or other reasons for adjusting an order.

### ReasonText

- **Field API Name:** `ssot__ReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason description as to why the adjustment was given.

### TotalAdjustmentTaxAmount

- **Field API Name:** `ssot__TotalAdjustmentTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** If the order-level adjustment was distributed to each Fulfillment Order Product, then this contains a rollup of the tax allied to each of those Fulfillment Order Product distributed amounts.
