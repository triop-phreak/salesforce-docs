---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 269c18aaf7528d74167cea342a711106e76f0d668e47c62732b06d929b3b6d6a
title: Shopping Cart Product Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-shoppingcartproductengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shoppingcartproductengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ed83cd313361ffa25595bb822e00e66cf7b74a63f9eacefd9d4a63adf537e5b
products:
  - Data 360
---
# Shopping Cart Product Engagement DMO

## Object Properties

**Object API Name:** `ssot__ShoppingCartProductEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PersonalizationContentId** has a FOREIGNKEY relationship with the [Personalization Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationlogdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ShoppingCartEngagementId** has a FOREIGNKEY relationship with the [Shopping Cart Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shoppingcartengagementdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **UtmId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [AdjustedTotalProductAmount](#adjustedtotalproductamount)
- [AdjustmentAmount](#adjustmentamount)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CreatedDate](#createddate)
- [CurrencyId](#currencyid)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeliveryAmount](#deliveryamount)
- [EngagementChannelAction](#engagementchannelaction)
- [EngagementDateTm](#engagementdatetm)
- [EngagementType](#engagementtype)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsGiftOrder](#isgiftorder)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LocationId](#kq_locationid)
- [KQ_PersonalizationContentId](#kq_personalizationcontentid)
- [KQ_ShoppingCartEngagementId](#kq_shoppingcartengagementid)
- [KQ_UtmId](#kq_utmid)
- [LastModifiedDate](#lastmodifieddate)
- [LocationId](#locationid)
- [Name](#name)
- [PerslServiceProviderName](#perslserviceprovidername)
- [PersonalizationContentId](#personalizationcontentid)
- [PersonalizationId](#personalizationid)
- [PersonalizationRequestId](#personalizationrequestid)
- [PrimaryCouponName](#primarycouponname)
- [ProductAffiliationName](#productaffiliationname)
- [ProductAmount](#productamount)
- [ProductBrandName](#productbrandname)
- [ProductCategory2Name](#productcategory2name)
- [ProductCategory3Name](#productcategory3name)
- [ProductCategory4Name](#productcategory4name)
- [ProductCategory5Name](#productcategory5name)
- [ProductCategoryName](#productcategoryname)
- [ProductColorName](#productcolorname)
- [ProductDisplayPositionNumber](#productdisplaypositionnumber)
- [ProductId](#productid)
- [ProductImageURL](#productimageurl)
- [ProductIndexNumber](#productindexnumber)
- [ProductListId](#productlistid)
- [ProductListName](#productlistname)
- [ProductPrice](#productprice)
- [ProductQuantity](#productquantity)
- [ProductSKUNumber](#productskunumber)
- [ProductStyleName](#productstylename)
- [ProductTaxAmount](#producttaxamount)
- [ProductTotalDiscountAmount](#producttotaldiscountamount)
- [ProductVariantDescription](#productvariantdescription)
- [ProductViewURL](#productviewurl)
- [PromotionCouponId](#promotioncouponid)
- [ShoppingCartEngagementId](#shoppingcartengagementid)
- [ShoppingCartProductId](#shoppingcartproductid)
- [ShoppingCartProductItemName](#shoppingcartproductitemname)
- [UserAgentText](#useragenttext)
- [UtmCampaignName](#utmcampaignname)
- [UtmContentDescription](#utmcontentdescription)
- [UtmId](#utmid)
- [UtmMediumName](#utmmediumname)
- [UtmSourceName](#utmsourcename)
- [UtmSourcePlatformName](#utmsourceplatformname)
- [UtmTermDescription](#utmtermdescription)
- [WebSession](#websession)

### AdjustedTotalProductAmount

- **Field API Name:** `ssot__AdjustedTotalProductAmount__c`
- **Data Type:** DOUBLE
- **Description:** Price of all line items, after applying discounts and coupons (Total Product Amount: Total Adjustment Amount).

### AdjustmentAmount

- **Field API Name:** `ssot__AdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** The adjustment amount, if any, for this line item.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when this record was created.

### CurrencyId

- **Field API Name:** `ssot__CurrencyId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeliveryAmount

- **Field API Name:** `ssot__DeliveryAmount__c`
- **Data Type:** DOUBLE
- **Description:** The delivery charge for this line item.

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
- **Description:** Required. A unique, system-generated identifier for this ShoppingCartProductEngagement record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsGiftOrder

- **Field API Name:** `ssot__IsGiftOrder__c`
- **Data Type:** TEXT
- **Description:** Is the whole order a gift order.

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_LocationId

- **Field API Name:** `KQ_LocationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LocationId

### KQ_PersonalizationContentId

- **Field API Name:** `KQ_PersonalizationContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationContentId

### KQ_ShoppingCartEngagementId

- **Field API Name:** `KQ_ShoppingCartEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShoppingCartEngagementId

### KQ_UtmId

- **Field API Name:** `KQ_UtmId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtmId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time when a user last modified this record.

### LocationId

- **Field API Name:** `ssot__LocationId__c`
- **Data Type:** TEXT
- **Description:** The physical location associated with the item ( the physical store location).

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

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

### ProductAmount

- **Field API Name:** `ssot__ProductAmount__c`
- **Data Type:** DOUBLE
- **Description:** For this line item, product quantity * unit price.

### ProductBrandName

- **Field API Name:** `ssot__ProductBrandName__c`
- **Data Type:** TEXT
- **Description:** What is the brand of the product. For example, Snike shoes.

### ProductCategory2Name

- **Field API Name:** `ssot__ProductCategory2Name__c`
- **Data Type:** TEXT
- **Description:** The second Product Category assigned to the Shopping Cart Product Engagement.

### ProductCategory3Name

- **Field API Name:** `ssot__ProductCategory3Name__c`
- **Data Type:** TEXT
- **Description:** The third ProductCategory assigned to the Shopping Cart ProductEngagement.

### ProductCategory4Name

- **Field API Name:** `ssot__ProductCategory4Name__c`
- **Data Type:** TEXT
- **Description:** The fourth Product Category assigned to the Shopping Cart Product Engagement.

### ProductCategory5Name

- **Field API Name:** `ssot__ProductCategory5Name__c`
- **Data Type:** TEXT
- **Description:** The fifth Product Category assigned to the Shopping Cart Product Engagement.

### ProductCategoryName

- **Field API Name:** `ssot__ProductCategoryName__c`
- **Data Type:** TEXT
- **Description:** Classes of products (shoes, hats) within a larger catalog.

### ProductColorName

- **Field API Name:** `ssot__ProductColorName__c`
- **Data Type:** TEXT
- **Description:** The product color variant displayed on the search result.

### ProductDisplayPositionNumber

- **Field API Name:** `ssot__ProductDisplayPositionNumber__c`
- **Data Type:** DOUBLE
- **Description:** Position of a product in the list displayed.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** What is intended to be sold. For example, goods, services, bundles, made to order products.

### ProductImageURL

- **Field API Name:** `ssot__ProductImageURL__c`
- **Data Type:** TEXT
- **Description:** link to a page that hosts a product photo or image.

### ProductIndexNumber

- **Field API Name:** `ssot__ProductIndexNumber__c`
- **Data Type:** DOUBLE
- **Description:** The position of the item within a displayed list.

### ProductListId

- **Field API Name:** `ssot__ProductListId__c`
- **Data Type:** TEXT
- **Description:** Identifies a list to which the Shopping Cart Product belongs. Items within a Shopping Cart Product Engagement can belong to different lists.

### ProductListName

- **Field API Name:** `ssot__ProductListName__c`
- **Data Type:** TEXT
- **Description:** Names a list to which the Shopping Cart Product belongs. Items within a Shopping Cart Product Engagement can belong to different lists.

### ProductPrice

- **Field API Name:** `ssot__ProductPrice__c`
- **Data Type:** DOUBLE
- **Description:** The product price displayed on the search result.

### ProductQuantity

- **Field API Name:** `ssot__ProductQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The product package quantity displayed on the search result.

### ProductSKUNumber

- **Field API Name:** `ssot__ProductSKUNumber__c`
- **Data Type:** TEXT
- **Description:** The stock keeping unit (SKU) of a product displayed.

### ProductStyleName

- **Field API Name:** `ssot__ProductStyleName__c`
- **Data Type:** TEXT
- **Description:** The product style displayed on the search result.

### ProductTaxAmount

- **Field API Name:** `ssot__ProductTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The tax on this product line item.

### ProductTotalDiscountAmount

- **Field API Name:** `ssot__ProductTotalDiscountAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total of all item-level discounts applied.

### ProductVariantDescription

- **Field API Name:** `ssot__ProductVariantDescription__c`
- **Data Type:** TEXT
- **Description:** The item variant or unique code or description for additional item details/options.

### ProductViewURL

- **Field API Name:** `ssot__ProductViewURL__c`
- **Data Type:** TEXT
- **Description:** Link to detail page about a product that was displayed.

### PromotionCouponId

- **Field API Name:** `ssot__PromotionCouponId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShoppingCartEngagementId

- **Field API Name:** `ssot__ShoppingCartEngagementId__c`
- **Data Type:** TEXT
- **Description:** Data captured from user action at the ordering stage of the online shopping process.

### ShoppingCartProductId

- **Field API Name:** `ssot__ShoppingCartProductId__c`
- **Data Type:** TEXT
- **Description:** Product included in a shopping cart.

### ShoppingCartProductItemName

- **Field API Name:** `ssot__ShoppingCartProductItemName__c`
- **Data Type:** TEXT
- **Description:** A name given to an item/product in a shopping cart.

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
