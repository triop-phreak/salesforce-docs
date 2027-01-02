---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5c508f7a607d399acff776573826065dceaffa5dc49cab002d6dd63263825b8c
title: Shopping Wishlist Item Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-shoppingwishlistitemengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shoppingwishlistitemengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 878fc6ede51f3cd4d0f2987e8cca1383edb1d6a13c03c10ae5fdbf1404fd8c2b
products:
  - Data 360
---
# Shopping Wishlist Item Engagement DMO

## Object Properties

**Object API Name:** `ssot__ShoppingWishlistItemEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **UtmId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **ShoppingWishlistEngagementId** has a FOREIGNKEY relationship with the [Shopping Wishlist Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shoppingwishlistengagementdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **EngagementChannelActionId** has a FOREIGNKEY relationship with the [Engagement Channel Action DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchannelactiondmo-dmo.md) `Id` field.
- **PersonalizationContentId** has a FOREIGNKEY relationship with the [Personalization Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationlogdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.


## Fields

- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [EngagementChannelActionId](#engagementchannelactionid)
- [EngagementDateTime](#engagementdatetime)
- [EngagementType](#engagementtype)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_EngagementChannelActionId](#kq_engagementchannelactionid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LocationId](#kq_locationid)
- [KQ_PersonalizationContentId](#kq_personalizationcontentid)
- [KQ_ProductId](#kq_productid)
- [KQ_ShoppingWishlistEngagementId](#kq_shoppingwishlistengagementid)
- [KQ_UtmId](#kq_utmid)
- [LocationId](#locationid)
- [Name](#name)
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
- [ProductPriceAmount](#productpriceamount)
- [ProductQuantity](#productquantity)
- [ProductTotalDiscountAmount](#producttotaldiscountamount)
- [ProductVariantDescription](#productvariantdescription)
- [ShoppingWishlistEngagementId](#shoppingwishlistengagementid)
- [UserAgentText](#useragenttext)
- [UtmCampaignName](#utmcampaignname)
- [UtmContentDescription](#utmcontentdescription)
- [UtmId](#utmid)
- [UtmMediumName](#utmmediumname)
- [UtmSourceName](#utmsourcename)
- [UtmSourcePlatformName](#utmsourceplatformname)
- [UtmTermDescription](#utmtermdescription)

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

### EngagementChannelActionId

- **Field API Name:** `ssot__EngagementChannelActionId__c`
- **Data Type:** TEXT
- **Description:** An activity or operation that can be performed for an Engagement Channel Type, and for which there is business interest in recording details. For example, for the SMS Engagement Channel Type, there is business value in the Sent, Delivered and Read actions.

### EngagementDateTime

- **Field API Name:** `ssot__EngagementDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the Engagement/Channel Action. For certain Engagement Vehicles types, this can be different than the system datetime when the record is stored.

### EngagementType

- **Field API Name:** `ssot__EngagementType__c`
- **Data Type:** TEXT
- **Description:** Stores an event type defined in a system in which the engagement events are captures.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this ShoppingWishlistItemEngagement record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** The person you are, or is, dealing with using the system.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_EngagementChannelActionId

- **Field API Name:** `KQ_EngagementChannelActionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelActionId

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

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

### KQ_ShoppingWishlistEngagementId

- **Field API Name:** `KQ_ShoppingWishlistEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ShoppingWishlistEngagementId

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
- **Description:** Name of the Website Item.

### PerslServiceProviderName

- **Field API Name:** `ssot__PerslServiceProviderName__c`
- **Data Type:** TEXT
- **Description:** Name of the service that provided personalization.

### PersonalizationContentId

- **Field API Name:** `ssot__PersonalizationContentId__c`
- **Data Type:** TEXT
- **Description:** Identification token for a unique piece of digital content.

### PersonalizationId

- **Field API Name:** `ssot__PersonalizationId__c`
- **Data Type:** TEXT
- **Description:** Personalization Id uniquely identifies a personalization request for a particular personalization point and individual serviced by the personalization pipeline.

### PersonalizationRequestId

- **Field API Name:** `ssot__PersonalizationRequestId__c`
- **Data Type:** TEXT
- **Description:** Identifies a request to the Personalization service which results in one or more Personalization Content Records.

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
- **Description:** The first Product Category assigned to the Shopping Wishlist Item Engagement.

### ProductCategory2Name

- **Field API Name:** `ssot__ProductCategory2Name__c`
- **Data Type:** TEXT
- **Description:** The second Product Category assigned to the Shopping Wishlist Item Engagement.

### ProductCategory3Name

- **Field API Name:** `ssot__ProductCategory3Name__c`
- **Data Type:** TEXT
- **Description:** The third Product Category assigned to the Shopping Wishlist Item Engagement.

### ProductCategory4Name

- **Field API Name:** `ssot__ProductCategory4Name__c`
- **Data Type:** TEXT
- **Description:** The fourth Product Category assigned to the Shopping Wishlist Item Engagement.

### ProductCategory5Name

- **Field API Name:** `ssot__ProductCategory5Name__c`
- **Data Type:** TEXT
- **Description:** The fifth Product Category assigned to the Shopping Wishlist Item Engagement.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** A unique id for the product in a list provided in the event.

### ProductIndexNumber

- **Field API Name:** `ssot__ProductIndexNumber__c`
- **Data Type:** DOUBLE
- **Description:** The position of the item within a displayed list.

### ProductListId

- **Field API Name:** `ssot__ProductListId__c`
- **Data Type:** TEXT
- **Description:** Identifies a list to which the Shopping Wishlist Item belongs. Items within a Shopping Wishlist Item Engagement can belong to different lists.

### ProductListName

- **Field API Name:** `ssot__ProductListName__c`
- **Data Type:** TEXT
- **Description:** Names a list to which the Shopping Wishlist Item belongs. Items within a Shopping Wishlist Item Engagement can belong to different lists.

### ProductPriceAmount

- **Field API Name:** `ssot__ProductPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The price of the item.

### ProductQuantity

- **Field API Name:** `ssot__ProductQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of items.

### ProductTotalDiscountAmount

- **Field API Name:** `ssot__ProductTotalDiscountAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total of all item-level discounts applied.

### ProductVariantDescription

- **Field API Name:** `ssot__ProductVariantDescription__c`
- **Data Type:** TEXT
- **Description:** The item variant or unique code or description for additional item details/options.

### ShoppingWishlistEngagementId

- **Field API Name:** `ssot__ShoppingWishlistEngagementId__c`
- **Data Type:** TEXT
- **Description:** This is a One to One (1:1) relationship field. ShoppingWishlistItemEngagements is the relationship name and Shopping Wishlist Engagement is the referenced object. Maximum size is 15 characters.

### UserAgentText

- **Field API Name:** `ssot__UserAgentText__c`
- **Data Type:** TEXT
- **Description:** A field in HTTP requests, email envelopes and other communication protocols that can be decomposed into data such as browser type, device type and other data.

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
