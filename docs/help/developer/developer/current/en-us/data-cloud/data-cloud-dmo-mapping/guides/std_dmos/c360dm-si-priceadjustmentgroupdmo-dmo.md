---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c751fcf03d810063448d57483517cbbc6a31aebfa5550dcd814e67fb3d654bff
title: Price Adjustment Group DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-priceadjustmentgroupdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-priceadjustmentgroupdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ffa225a5a7d96c6a8856441b204dbf9f8b58d78a9e2768314d5be7af40f6761
products:
  - Data 360
---
# Price Adjustment Group DMO

## Object Properties

**Object API Name:** `ssot__PriceAdjustmentGroup__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **CouponId** has a FOREIGNKEY relationship with the [Coupon DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coupondmo-dmo.md) `Id` field.
- **SalesOrderProductPriceAdjustmentId** has a FOREIGNKEY relationship with the [Sales Order Product Price Adjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductpriceadjustmentdmo-dmo.md) `Id` field.
- **SalesOrderPriceAdjustmentId** has a FOREIGNKEY relationship with the [Sales Order Price Adjustment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderpriceadjustmentdmo-dmo.md) `Id` field.
- **OriginalPriceAdjustmentGroupId** has a FOREIGNKEY relationship with the [Price Adjustment Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-priceadjustmentgroupdmo-dmo.md) `Id` field.


## Fields

- [AdjustmentAmount](#adjustmentamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CouponId](#couponid)
- [CreatedDate](#createddate)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsManuallyApplied](#ismanuallyapplied)
- [KQ_CouponId](#kq_couponid)
- [KQ_Id](#kq_id)
- [KQ_OriginalPriceAdjustmentGroupId](#kq_originalpriceadjustmentgroupid)
- [KQ_PromotionId](#kq_promotionid)
- [KQ_SalesOrderPriceAdjustmentId](#kq_salesorderpriceadjustmentid)
- [KQ_SalesOrderProductPriceAdjustmentId](#kq_salesorderproductpriceadjustmentid)
- [LastModifiedDate](#lastmodifieddate)
- [Name](#name)
- [OriginalPriceAdjustmentGroupId](#originalpriceadjustmentgroupid)
- [PriceAdjustmentMethod](#priceadjustmentmethod)
- [PromotionId](#promotionid)
- [ReasonText](#reasontext)
- [SalesOrderPriceAdjustmentId](#salesorderpriceadjustmentid)
- [SalesOrderPriceAdjustmentTypeID](#salesorderpriceadjustmenttypeid)
- [SalesOrderProductPriceAdjustmentId](#salesorderproductpriceadjustmentid)

### AdjustmentAmount

- **Field API Name:** `ssot__AdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Amount, not including tax, of the OrderItemAdjustmentLineSummary. If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CouponId

- **Field API Name:** `ssot__CouponId__c`
- **Data Type:** TEXT
- **Description:** A specific discount coupon that is used to calculate the adjustment. This is a polymorphic and One to One (1:1) relationship field. PriceAdjustmentGroups is the relationship name and Coupon is the referenced object. Maximum size is 36 characters.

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
- **Description:** Description of the OrderItemAdjustmentLineSummary. Maximum size is 255 characters.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this PriceAdjustmentGroup record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsManuallyApplied

- **Field API Name:** `ssot__IsManuallyApplied__c`
- **Data Type:** TEXT
- **Description:** Was this Price Adjustment applied manually? An agent giving an adjustment that's  not part of coupon, campaign, or promotion. False by default.

### KQ_CouponId

- **Field API Name:** `KQ_CouponId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CouponId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_OriginalPriceAdjustmentGroupId

- **Field API Name:** `KQ_OriginalPriceAdjustmentGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OriginalPriceAdjustmentGroupId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_SalesOrderPriceAdjustmentId

- **Field API Name:** `KQ_SalesOrderPriceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderPriceAdjustmentId

### KQ_SalesOrderProductPriceAdjustmentId

- **Field API Name:** `KQ_SalesOrderProductPriceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderProductPriceAdjustmentId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when a user last modified this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** Required. Name of the OrderItemAdjustmentLineSummary. Maximum size is 255 characters.

### OriginalPriceAdjustmentGroupId

- **Field API Name:** `ssot__OriginalPriceAdjustmentGroupId__c`
- **Data Type:** TEXT
- **Description:** The original adjustment group. This is used for change order scenarios.

### PriceAdjustmentMethod

- **Field API Name:** `ssot__PriceAdjustmentMethod__c`
- **Data Type:** TEXT
- **Description:** Defines how the adjustment is calculated. Valid values used in Commerce Cloud are: percentage, fixed_price, amount, free, price_book_price, bonus, total_fixed_price, bonus_choice, percentage_off_options.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The specific promotions that provides discounts or other reasons for adjusting an order. This is a polymorphic relationship field. Maximum size is 36 characters.

### ReasonText

- **Field API Name:** `ssot__ReasonText__c`
- **Data Type:** TEXT
- **Description:** The reason description as to why the adjustment was given.

### SalesOrderPriceAdjustmentId

- **Field API Name:** `ssot__SalesOrderPriceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** An order-level price adjustment. This field allows joining from supertype to subtype.

### SalesOrderPriceAdjustmentTypeID

- **Field API Name:** `ssot__SalesOrderPriceAdjustmentTypeID__c`
- **Data Type:** TEXT
- **Description:** Required. Type of the OrderAdjustmentGroupSummary. Header represents an order-level adjustment with an OrderItemAdjustmentLineSummary for each OrderItemSummary on the OrderSummary. SplitLine represents any other related set of OrderItemAdjustmentLineSummaries. Possible values are: - Header - SplitLine If the OrderLifeCycleType field on the associated OrderSummary is set to UNMANAGED, then users with the Edit Unmanaged Order Summaries or B2B Commerce Integrator user permission can modify this field. Maximum size is 36 characters.

### SalesOrderProductPriceAdjustmentId

- **Field API Name:** `ssot__SalesOrderProductPriceAdjustmentId__c`
- **Data Type:** TEXT
- **Description:** An order product-level price adjustment. This field allows joining from supertype to subtype.
