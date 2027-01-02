---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1faee5089a141f637c6bb1ead825d3b7e8526eca0b151b38a265a8d56a5fc09c
title: Promotion Item Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionitemengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionitemengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 024bf37f8b58bd1dc625c5c0b569a9163686da7ee1a1edc216303a2ce820a781
products:
  - Data 360
---
# Promotion Item Engagement DMO

## Object Properties

**Object API Name:** `ssot__PromotionItemEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EngagementChannelActionId** has a FOREIGNKEY relationship with the [Engagement Channel Action DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchannelactiondmo-dmo.md) `Id` field.
- **ContentSlotName** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.
- **LocationId** has a FOREIGNKEY relationship with the [Location DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-locationdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **PromotionEngagementId** has a FOREIGNKEY relationship with the [Promotion Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionengagementdmo-dmo.md) `Id` field.
- **PersonalizationContentId** has a FOREIGNKEY relationship with the [Personalization Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationlogdmo-dmo.md) `Id` field.
- **UtmId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **PromotionObjectId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.


## Fields

- [BrandName](#brandname)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentSlotName](#contentslotname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DigitalContentName](#digitalcontentname)
- [EngagementChannelActionId](#engagementchannelactionid)
- [EngagementDateTime](#engagementdatetime)
- [EngagementType](#engagementtype)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [ItemAffiliationName](#itemaffiliationname)
- [ItemCategory1Name](#itemcategory1name)
- [ItemCategory2Name](#itemcategory2name)
- [ItemCategory3Name](#itemcategory3name)
- [ItemCategory4Name](#itemcategory4name)
- [ItemCategory5Name](#itemcategory5name)
- [ItemId](#itemid)
- [ItemIndexNumber](#itemindexnumber)
- [ItemListId](#itemlistid)
- [ItemListName](#itemlistname)
- [ItemPriceAmount](#itempriceamount)
- [ItemQuantity](#itemquantity)
- [ItemTotalDiscountAmount](#itemtotaldiscountamount)
- [ItemVariantDescription](#itemvariantdescription)
- [KQ_ContentSlotName](#kq_contentslotname)
- [KQ_EngagementChannelActionId](#kq_engagementchannelactionid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LocationId](#kq_locationid)
- [KQ_PersonalizationContentId](#kq_personalizationcontentid)
- [KQ_PromotionEngagementId](#kq_promotionengagementid)
- [KQ_PromotionObjectId](#kq_promotionobjectid)
- [KQ_UtmId](#kq_utmid)
- [LocationId](#locationid)
- [Name](#name)
- [PerslServiceProviderName](#perslserviceprovidername)
- [PersonalizationContentId](#personalizationcontentid)
- [PersonalizationId](#personalizationid)
- [PersonalizationRequestId](#personalizationrequestid)
- [PrimaryCouponName](#primarycouponname)
- [PromotionEngagementId](#promotionengagementid)
- [PromotionName](#promotionname)
- [PromotionObjectId](#promotionobjectid)
- [UserAgentText](#useragenttext)
- [UtmCampaignName](#utmcampaignname)
- [UtmContentDescription](#utmcontentdescription)
- [UtmId](#utmid)
- [UtmMediumName](#utmmediumname)
- [UtmSourceName](#utmsourcename)
- [UtmSourcePlatformName](#utmsourceplatformname)
- [UtmTermDescription](#utmtermdescription)

### BrandName

- **Field API Name:** `ssot__BrandName__c`
- **Data Type:** TEXT
- **Description:** Name of the Brand associated with the Website Engagement Item.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContentSlotName

- **Field API Name:** `ssot__ContentSlotName__c`
- **Data Type:** TEXT
- **Description:** A banner or other defined location in a digital medium, ususally HTML, here content can be displayed.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DigitalContentName

- **Field API Name:** `ssot__DigitalContentName__c`
- **Data Type:** TEXT
- **Description:** Name of a creative, electronic media used in a Promotion.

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
- **Description:** Required. A unique, system-generated identifier for this PromotionItemEngagement record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** The person you are, or is, dealing with using the system.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ItemAffiliationName

- **Field API Name:** `ssot__ItemAffiliationName__c`
- **Data Type:** TEXT
- **Description:** Names a supplying company or store location where the item is available.

### ItemCategory1Name

- **Field API Name:** `ssot__ItemCategory1Name__c`
- **Data Type:** TEXT
- **Description:** The first Website Item Category assigned to the Website Item Engagement.

### ItemCategory2Name

- **Field API Name:** `ssot__ItemCategory2Name__c`
- **Data Type:** TEXT
- **Description:** The second Item Category assigned to the Website Item Engagement.

### ItemCategory3Name

- **Field API Name:** `ssot__ItemCategory3Name__c`
- **Data Type:** TEXT
- **Description:** The third Item Category assigned to the Website Item Engagement.

### ItemCategory4Name

- **Field API Name:** `ssot__ItemCategory4Name__c`
- **Data Type:** TEXT
- **Description:** The fourth Item Category assigned to the Website Item Engagement.

### ItemCategory5Name

- **Field API Name:** `ssot__ItemCategory5Name__c`
- **Data Type:** TEXT
- **Description:** The fifth Item Category assigned to the Website Item Engagement.

### ItemId

- **Field API Name:** `ssot__ItemId__c`
- **Data Type:** TEXT
- **Description:** A unique id for the item in a list provided in the event.

### ItemIndexNumber

- **Field API Name:** `ssot__ItemIndexNumber__c`
- **Data Type:** DOUBLE
- **Description:** The position of the item within a displayed list.

### ItemListId

- **Field API Name:** `ssot__ItemListId__c`
- **Data Type:** TEXT
- **Description:** Identifies a list to which the website item belongs. Items within a Website Engagement can belong to different lists.

### ItemListName

- **Field API Name:** `ssot__ItemListName__c`
- **Data Type:** TEXT
- **Description:** Names a list to which the website item belongs.

### ItemPriceAmount

- **Field API Name:** `ssot__ItemPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The price of the item.

### ItemQuantity

- **Field API Name:** `ssot__ItemQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The quantity of items.

### ItemTotalDiscountAmount

- **Field API Name:** `ssot__ItemTotalDiscountAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total of all item-level discounts applied.

### ItemVariantDescription

- **Field API Name:** `ssot__ItemVariantDescription__c`
- **Data Type:** TEXT
- **Description:** The item variant or unique code or description for additional item details/options.

### KQ_ContentSlotName

- **Field API Name:** `KQ_ContentSlotName__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentSlotName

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

### KQ_PromotionEngagementId

- **Field API Name:** `KQ_PromotionEngagementId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionEngagementId

### KQ_PromotionObjectId

- **Field API Name:** `KQ_PromotionObjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionObjectId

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

### PromotionEngagementId

- **Field API Name:** `ssot__PromotionEngagementId__c`
- **Data Type:** TEXT
- **Description:** A user action with regard to an offer or encouragement to purchase or take an action.

### PromotionName

- **Field API Name:** `ssot__PromotionName__c`
- **Data Type:** TEXT
- **Description:** Name of a Promotion.

### PromotionObjectId

- **Field API Name:** `ssot__PromotionObjectId__c`
- **Data Type:** TEXT
- **Description:** Identifies a record iin an object that can play the role of a Promotion, including: Digital Content, Electronic Media, or an Ad.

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
