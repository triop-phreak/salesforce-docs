---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a312cb9886d9965bde82c4f4b0a9465b073d2d0125dbacb7c220470d83c545c
title: Sales Order Product Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-salesorderproductengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderproductengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9191f2e6698e12e9843ff8289058c5f15282d38507a440510e8f1065da93235
products:
  - Data 360
---
# Sales Order Product Engagement DMO

## Object Properties

**Object API Name:** `ssot__SalesOrderProductEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PersonalizationContentId** has a FOREIGNKEY relationship with the [Personalization Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationlogdmo-dmo.md) `Id` field.
- **UtmId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **ProductOrderEngagementId** has a FOREIGNKEY relationship with the [Product Order Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productorderengagementdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.


## Fields

- [AdjustmentTaxAmount](#adjustmenttaxamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [Description](#description)
- [EngagementChannelAction](#engagementchannelaction)
- [EngagementDateTm](#engagementdatetm)
- [EngagementType](#engagementtype)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_Id](#kq_id)
- [KQ_PersonalizationContentId](#kq_personalizationcontentid)
- [KQ_ProductId](#kq_productid)
- [KQ_ProductOrderEngagementId](#kq_productorderengagementid)
- [KQ_UtmId](#kq_utmid)
- [LocationId](#locationid)
- [Name](#name)
- [OrderedQuantity](#orderedquantity)
- [OrderProductNumber](#orderproductnumber)
- [PerslServiceProviderName](#perslserviceprovidername)
- [PersonalizationContentId](#personalizationcontentid)
- [PersonalizationId](#personalizationid)
- [PersonalizationRequestId](#personalizationrequestid)
- [PrimaryCouponName](#primarycouponname)
- [ProductAffiliationName](#productaffiliationname)
- [ProductBrandName](#productbrandname)
- [ProductCategory1Name](#productcategory1name)
- [ProductCategory2Name](#productcategory2name)
- [ProductCategory3Name](#productcategory3name)
- [ProductCategory4Name](#productcategory4name)
- [ProductCategory5Name](#productcategory5name)
- [ProductId](#productid)
- [ProductIndexNumber](#productindexnumber)
- [ProductListId](#productlistid)
- [ProductListName](#productlistname)
- [ProductOrderEngagementId](#productorderengagementid)
- [ProductPriceAmount](#productpriceamount)
- [ProductTaxAmount](#producttaxamount)
- [ProductTotalDiscountAmount](#producttotaldiscountamount)
- [ProductVariantDescription](#productvariantdescription)
- [ShippingCostAmount](#shippingcostamount)
- [TotalAdjustmentAmount](#totaladjustmentamount)
- [TotalLineAmount](#totallineamount)
- [TotalTaxAmount](#totaltaxamount)
- [UnitPriceAmount](#unitpriceamount)
- [UnitPriceQuantityUOMId](#unitpricequantityuomid)
- [UserAgentText](#useragenttext)
- [UtmCampaignName](#utmcampaignname)
- [UtmContentDescription](#utmcontentdescription)
- [UtmId](#utmid)
- [UtmMediumName](#utmmediumname)
- [UtmSourceName](#utmsourcename)
- [UtmSourcePlatformName](#utmsourceplatformname)
- [UtmTermDescription](#utmtermdescription)
- [WebSession](#websession)

### AdjustmentTaxAmount

- **Field API Name:** `ssot__AdjustmentTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total Adjustment Amount * Tax Rate.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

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
- **Description:** Description of the Order Item.

### EngagementChannelAction

- **Field API Name:** `ssot__EngagementChannelAction__c`
- **Data Type:** TEXT
- **Description:** Action taken within the engagement channel, such as open, click, or unsubscribe.

### EngagementDateTm

- **Field API Name:** `ssot__EngagementDateTm__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the engagement date tm.

### EngagementType

- **Field API Name:** `ssot__EngagementType__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the engagement type.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this SalesOrderProductEngagement record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_PersonalizationContentId

- **Field API Name:** `KQ_PersonalizationContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationContentId

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ProductOrderEngagementId

- **Field API Name:** `KQ_ProductOrderEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductOrderEngagementId

### KQ_UtmId

- **Field API Name:** `KQ_UtmId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtmId

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The physical location associated with the item ( the physical store location).

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### OrderedQuantity

- **Field API Name:** `ssot__OrderedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Number of units of the product being ordered.

### OrderProductNumber

- **Field API Name:** `ssot__OrderProductNumber__c`
- **Data Type:** TEXT
- **Description:** Automatically-generated number that identifies the order product.

### PerslServiceProviderName

- **Field API Name:** `ssot__PerslServiceProviderName__c`
- **Data Type:** TEXT
- **Description:** Name of the personalization service provider associated with the engagement.

### PersonalizationContentId

- **Field API Name:** `ssot__PersonalizationContentId__c`
- **Data Type:** TEXT
- **Description:** Identification token for a unique piece of digital content.

### PersonalizationId

- **Field API Name:** `ssot__PersonalizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PersonalizationRequestId

- **Field API Name:** `ssot__PersonalizationRequestId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PrimaryCouponName

- **Field API Name:** `ssot__PrimaryCouponName__c`
- **Data Type:** TEXT
- **Description:** Multiple coupons could apply to an Item. If multiple exist, this identifies the primary one, recorded as a text value rather than a reference.

### ProductAffiliationName

- **Field API Name:** `ssot__ProductAffiliationName__c`
- **Data Type:** TEXT
- **Description:** Names a supplying company or store location where the item is available.

### ProductBrandName

- **Field API Name:** `ssot__ProductBrandName__c`
- **Data Type:** TEXT
- **Description:** Name of the product brand of the item.

### ProductCategory1Name

- **Field API Name:** `ssot__ProductCategory1Name__c`
- **Data Type:** TEXT
- **Description:** The first Product Category assigned to the Sales Order Product Engagement.

### ProductCategory2Name

- **Field API Name:** `ssot__ProductCategory2Name__c`
- **Data Type:** TEXT
- **Description:** The second Product Category assigned to the Sales Order Product  Engagement.

### ProductCategory3Name

- **Field API Name:** `ssot__ProductCategory3Name__c`
- **Data Type:** TEXT
- **Description:** The third Product Category assigned to the Sales Order Product  Engagement.

### ProductCategory4Name

- **Field API Name:** `ssot__ProductCategory4Name__c`
- **Data Type:** TEXT
- **Description:** The fourth Product Category assigned to theSales Order Product Engagement.

### ProductCategory5Name

- **Field API Name:** `ssot__ProductCategory5Name__c`
- **Data Type:** TEXT
- **Description:** The fifth Product Category assigned to theSales Order Product Engagement.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** The service, product or charge associated with this SalesOrderProduct.

### ProductIndexNumber

- **Field API Name:** `ssot__ProductIndexNumber__c`
- **Data Type:** DOUBLE
- **Description:** The position of the item within a displayed list.

### ProductListId

- **Field API Name:** `ssot__ProductListId__c`
- **Data Type:** TEXT
- **Description:** Identifies a list to which the Sales Order Product belongs. Items within a Sales Order Product Engagement can belong to different lists.

### ProductListName

- **Field API Name:** `ssot__ProductListName__c`
- **Data Type:** TEXT
- **Description:** Names a list to which the Sales Order Product  belongs. Items within a Sales Order Product Engagement can belong to different lists.

### ProductOrderEngagementId

- **Field API Name:** `ssot__ProductOrderEngagementId__c`
- **Data Type:** TEXT
- **Description:** Reference to the order header that this order product is a child of.

### ProductPriceAmount

- **Field API Name:** `ssot__ProductPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Product Quantity * Unit Price Amount.

### ProductTaxAmount

- **Field API Name:** `ssot__ProductTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Product Price Amount * Tax Rate.

### ProductTotalDiscountAmount

- **Field API Name:** `ssot__ProductTotalDiscountAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total of all item-level discounts applied.

### ProductVariantDescription

- **Field API Name:** `ssot__ProductVariantDescription__c`
- **Data Type:** TEXT
- **Description:** The item variant or unique code or description for additional item details/options.

### ShippingCostAmount

- **Field API Name:** `ssot__ShippingCostAmount__c`
- **Data Type:** DOUBLE
- **Description:** Shipping cost charged to customer.

### TotalAdjustmentAmount

- **Field API Name:** `ssot__TotalAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total amount of all adjustments (discounts, promotions, manual adjustments) made to the line item.

### TotalLineAmount

- **Field API Name:** `ssot__TotalLineAmount__c`
- **Data Type:** DOUBLE
- **Description:** (Product Price Amount: Total Adjustment Amount ) + Total Tax Amount.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Total line level taxes (ProductTaxAmount: TotalAdjustmentTaxAmount). If TotalProductTaxAmount = $1.00 and TotalAdjustmentTaxAmount = $.10, then TotalTaxAmount = $.90.

### UnitPriceAmount

- **Field API Name:** `ssot__UnitPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the unit price amount. Do not include currency symbols or commas.

### UnitPriceQuantityUOMId

- **Field API Name:** `ssot__UnitPriceQuantityUOMId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### UserAgentText

- **Field API Name:** `ssot__UserAgentText__c`
- **Data Type:** TEXT
- **Description:** Full user agent string identifying the browser, operating system, and device used during the engagement.

### UtmCampaignName

- **Field API Name:** `ssot__UtmCampaignName__c`
- **Data Type:** TEXT
- **Description:** The name of a Marketing Campaign.

### UtmContentDescription

- **Field API Name:** `ssot__UtmContentDescription__c`
- **Data Type:** TEXT
- **Description:** Used to differentiate creatives. For example, if you have two call-to-action links within the same email message, you can use utm_content and set different values for each so you can tell which version is more effective.

### UtmId

- **Field API Name:** `ssot__UtmId__c`
- **Data Type:** TEXT
- **Description:** Id of the Urchin Tracking Module (UTM), which is a set of one or more code snippets that are added to a URL to support tracking. The UTM Id usually stores the ID of a Campaign.

### UtmMediumName

- **Field API Name:** `ssot__UtmMediumName__c`
- **Data Type:** TEXT
- **Description:** Identifies the vehicles that you are using to market your company.

### UtmSourceName

- **Field API Name:** `ssot__UtmSourceName__c`
- **Data Type:** TEXT
- **Description:** Identifies the subchannel that's  the source of the engagement, for example Facebook or Instagram.

### UtmSourcePlatformName

- **Field API Name:** `ssot__UtmSourcePlatformName__c`
- **Data Type:** TEXT
- **Description:** The platform responsible for directing traffic to a given Analytics property (such as a buying platform that manages organic traffic data). For example: Search Ads 360 or Display & Video 360.

### UtmTermDescription

- **Field API Name:** `ssot__UtmTermDescription__c`
- **Data Type:** TEXT
- **Description:** A paid keyword. Maximum size is 255 characters.

### WebSession

- **Field API Name:** `ssot__WebSession__c`
- **Data Type:** TEXT
- **Description:** Identifier for the web session associated with the engagement.
