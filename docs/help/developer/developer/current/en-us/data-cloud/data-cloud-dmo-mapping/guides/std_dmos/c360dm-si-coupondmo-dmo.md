---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98c0b9fb837e149dc6a043172909dc5773173491d0e1a23743777762697c2125
title: Coupon DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-coupondmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-coupondmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebee9ad8f98d872380b0272124072e43233b042314c10ab1a282dea9432c6ea3
products:
  - Data 360
---
# Coupon DMO

A certificate, code, or scan code that entitles the holder to a discount or benefit when redeemed against a promotion.

## Object Properties

**Object API Name:** `ssot__Coupon__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CouponCode](#couponcode)
- [CouponStatus](#couponstatus)
- [CurrencyCode](#currencycode)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DiscountAmount](#discountamount)
- [DiscountPercentage](#discountpercentage)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [IsReturnCoupon](#isreturncoupon)
- [IsValid](#isvalid)
- [KQ_Id](#kq_id)
- [KQ_PromotionId](#kq_promotionid)
- [PrimaryScanCodeLabel](#primaryscancodelabel)
- [PromotionId](#promotionid)
- [ReturnCouponReason](#returncouponreason)
- [ScanCode](#scancode)
- [SecondaryScanCodeLabel](#secondaryscancodelabel)
- [Type](#type)

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CouponCode

- **Field API Name:** `ssot__CouponCode__c`
- **Data Type:** TEXT
- **Description:** Coupon code for the coupon. A buyer can use the coupon code to qualify for a promotion.

### CouponStatus

- **Field API Name:** `ssot__CouponStatus__c`
- **Data Type:** TEXT
- **Description:** Status of the coupon. Possible values are: - Active - Inactive The default value is Inactive. Maximum size is 36 characters.

### CurrencyCode

- **Field API Name:** `ssot__CurrencyCode__c`
- **Data Type:** TEXT
- **Description:** The ISO currency code for the coupon's monetary amounts, such as the discount amount.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DiscountAmount

- **Field API Name:** `ssot__DiscountAmount__c`
- **Data Type:** DOUBLE
- **Description:** The amount of price reduction from the standard price, expressed as a fixed amount. For example, $2.00.

### DiscountPercentage

- **Field API Name:** `ssot__DiscountPercentage__c`
- **Data Type:** DOUBLE
- **Description:** The amount of price reduction from the standard price, expressed as a decimal fraction. For example, .10 for 10% off.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this Coupon record. Maximum size is 36 characters.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsReturnCoupon

- **Field API Name:** `ssot__IsReturnCoupon__c`
- **Data Type:** TEXT
- **Description:** Whether the coupon is return coupon (true) or not (false).

### IsValid

- **Field API Name:** `ssot__IsValid__c`
- **Data Type:** TEXT
- **Description:** True if the coupon is valid and unexpired.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### PrimaryScanCodeLabel

- **Field API Name:** `ssot__PrimaryScanCodeLabel__c`
- **Data Type:** TEXT
- **Description:** The verbiage on the coupon used to identify the primary scan code.

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The ID of the promotion associated with the coupon.

### ReturnCouponReason

- **Field API Name:** `ssot__ReturnCouponReason__c`
- **Data Type:** TEXT
- **Description:** The reason for returning the coupon. For example, out of date or out of stock.

### ScanCode

- **Field API Name:** `ssot__ScanCode__c`
- **Data Type:** TEXT
- **Description:** Name of the coupon.

### SecondaryScanCodeLabel

- **Field API Name:** `ssot__SecondaryScanCodeLabel__c`
- **Data Type:** TEXT
- **Description:** The verbiage on the coupon used to identify the secondary scan code.

### Type

- **Field API Name:** `Type__c`
- **Data Type:** TEXT
- **Description:** Discriminator for coupon kind (Single-Code for Commerce, Multi-Code for Marketing lists).
