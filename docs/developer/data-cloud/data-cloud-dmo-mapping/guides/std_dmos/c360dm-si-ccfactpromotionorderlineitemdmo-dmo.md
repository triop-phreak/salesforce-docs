---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a34a335475992663f49f68db9a988558e2f82eac1aed0c146959c03b44ec770d
title: Cc Fact Promotion Order Line Item DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-ccfactpromotionorderlineitemdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccfactpromotionorderlineitemdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aa2eb63afec9485ceeb47792689297b15ae044ddc746759bee3564b11b4a89c1
products:
  - Data 360
---
# Cc Fact Promotion Order Line Item DMO

This DMO stores detailed information about promotion applications to order line items. Each record links a specific promotion to a line item, capturing discount amounts and associated dimension references.

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `CcFactPromotionOrderLineItem_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 260 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PromotionId** has a FOREIGNKEY relationship with the [Cc Dim Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimpromotiondmo-dmo.md) `Id` field.
- **SkuId** has a FOREIGNKEY relationship with the [Cc Dim Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimproductdmo-dmo.md) `Id` field.
- **LineItemId** has a FOREIGNKEY relationship with the [Cc Fact Order Line Item DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccfactorderlineitemdmo-dmo.md) `Id` field.
- **UtcSubmitDayId** has a FOREIGNKEY relationship with the [Cc Dim Date DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimdatedmo-dmo.md) `Id` field.
- **UtcSubmitTimeId** has a FOREIGNKEY relationship with the [Cc Dim Time DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimtimedmo-dmo.md) `Id` field.
- **StandardSubmitDayId** has a FOREIGNKEY relationship with the [Cc Dim Date DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimdatedmo-dmo.md) `Id` field.
- **StandardSubmitTimeId** has a FOREIGNKEY relationship with the [Cc Dim Time DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimtimedmo-dmo.md) `Id` field.
- **StandardTimeZoneId** has a FOREIGNKEY relationship with the [Cc Dim Time Zone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimtimezonedmo-dmo.md) `Id` field.
- **LocaleId** has a FOREIGNKEY relationship with the [Cc Dim Locale DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimlocaledmo-dmo.md) `Id` field.
- **SiteId** has a FOREIGNKEY relationship with the [Cc Dim Site DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsitedmo-dmo.md) `Id` field.
- **BusinessChannelId** has a FOREIGNKEY relationship with the [Cc Dim Business Channel DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimbusinesschanneldmo-dmo.md) `Id` field.
- **UserAgentId** has a FOREIGNKEY relationship with the [Cc Dim User Agent DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimuseragentdmo-dmo.md) `Id` field.
- **CampaignId** has a FOREIGNKEY relationship with the [Cc Dim Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcampaigndmo-dmo.md) `Id` field.
- **SourceCodeGroupId** has a FOREIGNKEY relationship with the [Cc Dim Source Code Group DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimsourcecodegroupdmo-dmo.md) `Id` field.
- **CustomerId** has a FOREIGNKEY relationship with the [Cc Dim Customer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcustomerdmo-dmo.md) `Id` field.
- **LocalCurrencyId** has a FOREIGNKEY relationship with the [Cc Dim Currency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcurrencydmo-dmo.md) `Id` field.
- **StandardCurrencyId** has a FOREIGNKEY relationship with the [Cc Dim Currency DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcurrencydmo-dmo.md) `Id` field.
- **ShippingGeographyId** has a FOREIGNKEY relationship with the [Cc Dim Geography DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimgeographydmo-dmo.md) `Id` field.
- **InvoiceGeographyId** has a FOREIGNKEY relationship with the [Cc Dim Geography DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimgeographydmo-dmo.md) `Id` field.
- **CustomerGeographyId** has a FOREIGNKEY relationship with the [Cc Dim Geography DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimgeographydmo-dmo.md) `Id` field.
- **CouponId** has a FOREIGNKEY relationship with the [Cc Dim Coupon DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-ccdimcoupondmo-dmo.md) `Id` field.


## Fields

- [AiAgentSessionIdentifier](#aiagentsessionidentifier)
- [BusinessChannelId](#businesschannelid)
- [BuyerEmail](#buyeremail)
- [CampaignId](#campaignid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CouponId](#couponid)
- [CustomerGeographyId](#customergeographyid)
- [CustomerId](#customerid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [HasTrackingOptedOut](#hastrackingoptedout)
- [Id](#id)
- [InternalOrganizationId](#internalorganizationid)
- [InvoiceGeographyId](#invoicegeographyid)
- [IsAnonymous](#isanonymous)
- [KQ_BusinessChannelId](#kq_businesschannelid)
- [KQ_CampaignId](#kq_campaignid)
- [KQ_CouponId](#kq_couponid)
- [KQ_CustomerGeographyId](#kq_customergeographyid)
- [KQ_CustomerId](#kq_customerid)
- [KQ_Id](#kq_id)
- [KQ_InvoiceGeographyId](#kq_invoicegeographyid)
- [KQ_LineItemId](#kq_lineitemid)
- [KQ_LocalCurrencyId](#kq_localcurrencyid)
- [KQ_LocaleId](#kq_localeid)
- [KQ_PromotionId](#kq_promotionid)
- [KQ_ShippingGeographyId](#kq_shippinggeographyid)
- [KQ_SiteId](#kq_siteid)
- [KQ_SkuId](#kq_skuid)
- [KQ_SourceCodeGroupId](#kq_sourcecodegroupid)
- [KQ_StandardCurrencyId](#kq_standardcurrencyid)
- [KQ_StandardSubmitDayId](#kq_standardsubmitdayid)
- [KQ_StandardSubmitTimeId](#kq_standardsubmittimeid)
- [KQ_StandardTimeZoneId](#kq_standardtimezoneid)
- [KQ_UserAgentId](#kq_useragentid)
- [KQ_UtcSubmitDayId](#kq_utcsubmitdayid)
- [KQ_UtcSubmitTimeId](#kq_utcsubmittimeid)
- [LineItemId](#lineitemid)
- [LocalCurrencyId](#localcurrencyid)
- [LocaleId](#localeid)
- [LocalGrossMerchandiseValue](#localgrossmerchandisevalue)
- [LocalManualDiscount](#localmanualdiscount)
- [LocalManualDiscountOrderAlloc](#localmanualdiscountorderalloc)
- [LocalManualDiscountShippingAlloc](#localmanualdiscountshippingalloc)
- [LocalPromotionDiscount](#localpromotiondiscount)
- [LocalPromotionDiscountOrderAlloc](#localpromotiondiscountorderalloc)
- [LocalPromotionDiscountShippingAlloc](#localpromotiondiscountshippingalloc)
- [LocalShipping](#localshipping)
- [LocalShippingOrderAlloc](#localshippingorderalloc)
- [LocalTax](#localtax)
- [LocalTaxOrderAlloc](#localtaxorderalloc)
- [NaturalLineItemIdentifier](#naturallineitemidentifier)
- [NaturalOrderIdentifier](#naturalorderidentifier)
- [OrderIdentifier](#orderidentifier)
- [PromotionId](#promotionid)
- [PromotionInstanceIdentifier](#promotioninstanceidentifier)
- [Quantity](#quantity)
- [ShippingGeographyId](#shippinggeographyid)
- [SiteId](#siteid)
- [SkuId](#skuid)
- [SourceCodeGroupId](#sourcecodegroupid)
- [StandardCurrencyId](#standardcurrencyid)
- [StandardGrossMerchandiseValue](#standardgrossmerchandisevalue)
- [StandardManualDiscount](#standardmanualdiscount)
- [StandardManualDiscountOrderAlloc](#standardmanualdiscountorderalloc)
- [StandardManualDiscountShippingAlloc](#standardmanualdiscountshippingalloc)
- [StandardPromotionDiscount](#standardpromotiondiscount)
- [StandardPromotionDiscountOrderAlloc](#standardpromotiondiscountorderalloc)
- [StandardPromotionDiscountShipAlloc](#standardpromotiondiscountshipalloc)
- [StandardShipping](#standardshipping)
- [StandardShippingOrderAlloc](#standardshippingorderalloc)
- [StandardSubmitDayId](#standardsubmitdayid)
- [StandardSubmitTimeId](#standardsubmittimeid)
- [StandardSubmitTimestamp](#standardsubmittimestamp)
- [StandardTax](#standardtax)
- [StandardTaxOrderAlloc](#standardtaxorderalloc)
- [StandardTimeZoneId](#standardtimezoneid)
- [UserAgentId](#useragentid)
- [UtcSubmitDayId](#utcsubmitdayid)
- [UtcSubmitTimeId](#utcsubmittimeid)
- [UtcSubmitTimestamp](#utcsubmittimestamp)
- [UtcUpdateTimestamp](#utcupdatetimestamp)
- [VisitorIdentifier](#visitoridentifier)

### AiAgentSessionIdentifier

- **Field API Name:** `AiAgentSessionIdentifier__c`
- **Data Type:** TEXT
- **Description:** Identifier of the Agentforce session.

### BusinessChannelId

- **Field API Name:** `BusinessChannelId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_business_channel.

### BuyerEmail

- **Field API Name:** `BuyerEmail__c`
- **Data Type:** TEXT
- **Description:** Email address of the buyer.

### CampaignId

- **Field API Name:** `CampaignId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_campaign.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CouponId

- **Field API Name:** `CouponId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_coupon for the coupon.

### CustomerGeographyId

- **Field API Name:** `CustomerGeographyId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_geography for customer's address.

### CustomerId

- **Field API Name:** `CustomerId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_customer.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### HasTrackingOptedOut

- **Field API Name:** `HasTrackingOptedOut__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the customer has opted out of tracking.

### Id

- **Field API Name:** `Id__c`
- **Data Type:** DOUBLE
- **Description:** Unique identifier for the promotion line item.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InvoiceGeographyId

- **Field API Name:** `InvoiceGeographyId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_geography for invoice location.

### IsAnonymous

- **Field API Name:** `IsAnonymous__c`
- **Data Type:** BOOLEAN
- **Description:** Boolean indicating if the customer is anonymous.

### KQ_BusinessChannelId

- **Field API Name:** `KQ_BusinessChannelId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BusinessChannelId

### KQ_CampaignId

- **Field API Name:** `KQ_CampaignId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CampaignId

### KQ_CouponId

- **Field API Name:** `KQ_CouponId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CouponId

### KQ_CustomerGeographyId

- **Field API Name:** `KQ_CustomerGeographyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CustomerGeographyId

### KQ_CustomerId

- **Field API Name:** `KQ_CustomerId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CustomerId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_InvoiceGeographyId

- **Field API Name:** `KQ_InvoiceGeographyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for InvoiceGeographyId

### KQ_LineItemId

- **Field API Name:** `KQ_LineItemId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LineItemId

### KQ_LocalCurrencyId

- **Field API Name:** `KQ_LocalCurrencyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocalCurrencyId

### KQ_LocaleId

- **Field API Name:** `KQ_LocaleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocaleId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_ShippingGeographyId

- **Field API Name:** `KQ_ShippingGeographyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShippingGeographyId

### KQ_SiteId

- **Field API Name:** `KQ_SiteId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SiteId

### KQ_SkuId

- **Field API Name:** `KQ_SkuId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SkuId

### KQ_SourceCodeGroupId

- **Field API Name:** `KQ_SourceCodeGroupId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SourceCodeGroupId

### KQ_StandardCurrencyId

- **Field API Name:** `KQ_StandardCurrencyId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StandardCurrencyId

### KQ_StandardSubmitDayId

- **Field API Name:** `KQ_StandardSubmitDayId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StandardSubmitDayId

### KQ_StandardSubmitTimeId

- **Field API Name:** `KQ_StandardSubmitTimeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StandardSubmitTimeId

### KQ_StandardTimeZoneId

- **Field API Name:** `KQ_StandardTimeZoneId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for StandardTimeZoneId

### KQ_UserAgentId

- **Field API Name:** `KQ_UserAgentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UserAgentId

### KQ_UtcSubmitDayId

- **Field API Name:** `KQ_UtcSubmitDayId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtcSubmitDayId

### KQ_UtcSubmitTimeId

- **Field API Name:** `KQ_UtcSubmitTimeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtcSubmitTimeId

### LineItemId

- **Field API Name:** `LineItemId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_fact_line_item.

### LocalCurrencyId

- **Field API Name:** `LocalCurrencyId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_currency for local currency.

### LocaleId

- **Field API Name:** `LocaleId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_locale.

### LocalGrossMerchandiseValue

- **Field API Name:** `LocalGrossMerchandiseValue__c`
- **Data Type:** DOUBLE
- **Description:** The gross merchandise value of the line item (in tendered currency).

### LocalManualDiscount

- **Field API Name:** `LocalManualDiscount__c`
- **Data Type:** DOUBLE
- **Description:** The line item manual discounts associated with the line item.

### LocalManualDiscountOrderAlloc

- **Field API Name:** `LocalManualDiscountOrderAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The order level manual discounts associated with the line item (pro-rated).

### LocalManualDiscountShippingAlloc

- **Field API Name:** `LocalManualDiscountShippingAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The shipping level manual discounts associated with the line item (pro-rated).

### LocalPromotionDiscount

- **Field API Name:** `LocalPromotionDiscount__c`
- **Data Type:** DOUBLE
- **Description:** The line item promotional discounts associated with the line item.

### LocalPromotionDiscountOrderAlloc

- **Field API Name:** `LocalPromotionDiscountOrderAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The order level promotional discounts associated with the line item (pro-rated).

### LocalPromotionDiscountShippingAlloc

- **Field API Name:** `LocalPromotionDiscountShippingAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The line item shipping level promotional discounts associated with the line item (pro-rated).

### LocalShipping

- **Field API Name:** `LocalShipping__c`
- **Data Type:** DOUBLE
- **Description:** The line item level shipping.

### LocalShippingOrderAlloc

- **Field API Name:** `LocalShippingOrderAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The order level shipping (pro-rated).

### LocalTax

- **Field API Name:** `LocalTax__c`
- **Data Type:** DOUBLE
- **Description:** Line item tax in local currency.

### LocalTaxOrderAlloc

- **Field API Name:** `LocalTaxOrderAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The order level tax (pro-rated).

### NaturalLineItemIdentifier

- **Field API Name:** `NaturalLineItemIdentifier__c`
- **Data Type:** TEXT
- **Description:** Normalized line item identifier.

### NaturalOrderIdentifier

- **Field API Name:** `NaturalOrderIdentifier__c`
- **Data Type:** TEXT
- **Description:** The natural key representing the order in the source system.

### OrderIdentifier

- **Field API Name:** `OrderIdentifier__c`
- **Data Type:** DOUBLE
- **Description:** A surrogate key representing the order associated with the line item.

### PromotionId

- **Field API Name:** `PromotionId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_promotion.

### PromotionInstanceIdentifier

- **Field API Name:** `PromotionInstanceIdentifier__c`
- **Data Type:** DOUBLE
- **Description:** Unique key representing the usage/application of a promotion in an order.

### Quantity

- **Field API Name:** `Quantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of units of this line item that were purchased.

### ShippingGeographyId

- **Field API Name:** `ShippingGeographyId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_geography for shipping location.

### SiteId

- **Field API Name:** `SiteId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_site for the submission site.

### SkuId

- **Field API Name:** `SkuId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_product for the SKU affected by the promotion.

### SourceCodeGroupId

- **Field API Name:** `SourceCodeGroupId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_source_code_group.

### StandardCurrencyId

- **Field API Name:** `StandardCurrencyId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_currency for standard currency.

### StandardGrossMerchandiseValue

- **Field API Name:** `StandardGrossMerchandiseValue__c`
- **Data Type:** DOUBLE
- **Description:** The gross merchandise value of the line item as determined by the attribution of promotional GMV to promotions.

### StandardManualDiscount

- **Field API Name:** `StandardManualDiscount__c`
- **Data Type:** DOUBLE
- **Description:** The line item manual discounts associated with the line item.

### StandardManualDiscountOrderAlloc

- **Field API Name:** `StandardManualDiscountOrderAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The order level manual discounts associated with the line item (pro-rated).

### StandardManualDiscountShippingAlloc

- **Field API Name:** `StandardManualDiscountShippingAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The shipping level manual discounts associated with the line item (pro-rated).

### StandardPromotionDiscount

- **Field API Name:** `StandardPromotionDiscount__c`
- **Data Type:** DOUBLE
- **Description:** The line item promotional discounts associated with the line item.

### StandardPromotionDiscountOrderAlloc

- **Field API Name:** `StandardPromotionDiscountOrderAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The order level promotional discounts associated with the line item (pro-rated).

### StandardPromotionDiscountShipAlloc

- **Field API Name:** `StandardPromotionDiscountShipAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The line item shipping level promotional discounts associated with the line item (pro-rated).

### StandardShipping

- **Field API Name:** `StandardShipping__c`
- **Data Type:** DOUBLE
- **Description:** The line item level shipping.

### StandardShippingOrderAlloc

- **Field API Name:** `StandardShippingOrderAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The order level shipping (pro-rated).

### StandardSubmitDayId

- **Field API Name:** `StandardSubmitDayId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_date for the standard submission day.

### StandardSubmitTimeId

- **Field API Name:** `StandardSubmitTimeId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_time for the standard submission time.

### StandardSubmitTimestamp

- **Field API Name:** `StandardSubmitTimestamp__c`
- **Data Type:** DATETIME
- **Description:** Timestamp when the promotion was applied, in standard time.

### StandardTax

- **Field API Name:** `StandardTax__c`
- **Data Type:** DOUBLE
- **Description:** Line item tax in local currency.

### StandardTaxOrderAlloc

- **Field API Name:** `StandardTaxOrderAlloc__c`
- **Data Type:** DOUBLE
- **Description:** The order level tax (pro-rated).

### StandardTimeZoneId

- **Field API Name:** `StandardTimeZoneId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_timezone for the standard time zone.

### UserAgentId

- **Field API Name:** `UserAgentId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_user_agent.

### UtcSubmitDayId

- **Field API Name:** `UtcSubmitDayId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_date for the UTC submission day.

### UtcSubmitTimeId

- **Field API Name:** `UtcSubmitTimeId__c`
- **Data Type:** DOUBLE
- **Description:** Foreign key to ccdw_dim_time for the UTC submission time.

### UtcSubmitTimestamp

- **Field API Name:** `UtcSubmitTimestamp__c`
- **Data Type:** DATETIME
- **Description:** UTC timestamp when the promotion was applied.

### UtcUpdateTimestamp

- **Field API Name:** `UtcUpdateTimestamp__c`
- **Data Type:** DATETIME
- **Description:** Last modified UTC timestamp of this record.

### VisitorIdentifier

- **Field API Name:** `VisitorIdentifier__c`
- **Data Type:** TEXT
- **Description:** Unique key representing an ID of the visitor.
