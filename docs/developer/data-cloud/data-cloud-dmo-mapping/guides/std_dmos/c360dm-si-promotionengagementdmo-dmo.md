---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92e7c82bd6b1f9c5c3c672aded903bb97b9c01b72dcc0a022e1ff580b3af08cb
title: Promotion Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-promotionengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotionengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3b8572d27a75431814fc58c7d837e1f50c91cd511ca4db49eacba2531214039b
products:
  - Data 360
---
# Promotion Engagement DMO

## Object Properties

**Object API Name:** `ssot__PromotionEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **DeviceLocaleId** has a FOREIGNKEY relationship with the [Locale DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-localedmo-dmo.md) `Id` field.
- **ContentSlotName** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.
- **EngagementChannelActionId** has a FOREIGNKEY relationship with the [Engagement Channel Action DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchannelactiondmo-dmo.md) `Id` field.
- **UtmId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **PromotionObjectId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **PersonalizationContentId** has a FOREIGNKEY relationship with the [Personalization Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationlogdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.


## Fields

- [BrowserName](#browsername)
- [BrowserRenderEngineName](#browserrenderenginename)
- [BrowserVendorName](#browservendorname)
- [BrowserVersionNumber](#browserversionnumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContentSlotName](#contentslotname)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceLocaleId](#devicelocaleid)
- [DeviceModelName](#devicemodelname)
- [DeviceType](#devicetype)
- [DeviceVendorName](#devicevendorname)
- [DigitalContentName](#digitalcontentname)
- [EngagementChannelActionId](#engagementchannelactionid)
- [EngagementDateTime](#engagementdatetime)
- [EngagementType](#engagementtype)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsPageView](#ispageview)
- [IsRecognizedBrowser](#isrecognizedbrowser)
- [KQ_ContentSlotName](#kq_contentslotname)
- [KQ_DeviceLocaleId](#kq_devicelocaleid)
- [KQ_EngagementChannelActionId](#kq_engagementchannelactionid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_PersonalizationContentId](#kq_personalizationcontentid)
- [KQ_PromotionObjectId](#kq_promotionobjectid)
- [KQ_UtmId](#kq_utmid)
- [OSName](#osname)
- [OSVendor](#osvendor)
- [OSVersionNumber](#osversionnumber)
- [PagePublicTitleName](#pagepublictitlename)
- [PageURL](#pageurl)
- [PerslServiceProviderName](#perslserviceprovidername)
- [PersonalizationContentId](#personalizationcontentid)
- [PersonalizationId](#personalizationid)
- [PersonalizationRequestId](#personalizationrequestid)
- [PromotionName](#promotionname)
- [PromotionObjectId](#promotionobjectid)
- [ReferrerURL](#referrerurl)
- [UserAgentText](#useragenttext)
- [UtmCampaignName](#utmcampaignname)
- [UtmContentDescription](#utmcontentdescription)
- [UtmId](#utmid)
- [UtmMediumName](#utmmediumname)
- [UtmSourceName](#utmsourcename)
- [UtmSourcePlatformName](#utmsourceplatformname)
- [UtmTermDescription](#utmtermdescription)
- [WebpageType](#webpagetype)
- [WebSession](#websession)

### BrowserName

- **Field API Name:** `ssot__BrowserName__c`
- **Data Type:** TEXT
- **Description:** Name of the client browser using the website.

### BrowserRenderEngineName

- **Field API Name:** `ssot__BrowserRenderEngineName__c`
- **Data Type:** TEXT
- **Description:** A library used in a browser to parse content, examples include: Webjet (Apple), Webkit (Google), EdgeHTML/Blink (Google), Edge (MS).

### BrowserVendorName

- **Field API Name:** `ssot__BrowserVendorName__c`
- **Data Type:** TEXT
- **Description:** Name of the vendor that provides the user's web browser.

### BrowserVersionNumber

- **Field API Name:** `ssot__BrowserVersionNumber__c`
- **Data Type:** TEXT
- **Description:** Version of the Browser.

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

### DeviceLocaleId

- **Field API Name:** `ssot__DeviceLocaleId__c`
- **Data Type:** TEXT
- **Description:** A geographic or political region that shares the same language and customs. Users of a software app often set their locale. Examples are en-US or fr-CH which are locales for english US or french Switzerland respectively.

### DeviceModelName

- **Field API Name:** `ssot__DeviceModelName__c`
- **Data Type:** TEXT
- **Description:** Descriptive term for a model, such as iphone 14 or Android 1.5 Cupcake.

### DeviceType

- **Field API Name:** `ssot__DeviceType__c`
- **Data Type:** TEXT
- **Description:** The name of the client device type used for in the engagement. Maximum size is 15 characters.

### DeviceVendorName

- **Field API Name:** `ssot__DeviceVendorName__c`
- **Data Type:** TEXT
- **Description:** Manufacturer or seller of the user's computing device.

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
- **Description:** Required. A unique, system-generated identifier for this PromotionEngagement record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** The person you are, or is, dealing with using the system.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IsPageView

- **Field API Name:** `ssot__IsPageView__c`
- **Data Type:** TEXT
- **Description:** True if the event involved a user viewing the web page or App.

### IsRecognizedBrowser

- **Field API Name:** `ssot__IsRecognizedBrowser__c`
- **Data Type:** BOOLEAN
- **Description:** True if the user's browser is a known type.

### KQ_ContentSlotName

- **Field API Name:** `KQ_ContentSlotName__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContentSlotName

### KQ_DeviceLocaleId

- **Field API Name:** `KQ_DeviceLocaleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DeviceLocaleId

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

### KQ_PersonalizationContentId

- **Field API Name:** `KQ_PersonalizationContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationContentId

### KQ_PromotionObjectId

- **Field API Name:** `KQ_PromotionObjectId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionObjectId

### KQ_UtmId

- **Field API Name:** `KQ_UtmId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtmId

### OSName

- **Field API Name:** `ssot__OSName__c`
- **Data Type:** TEXT
- **Description:** Operating System name of the client device using the website.

### OSVendor

- **Field API Name:** `ssot__OSVendor__c`
- **Data Type:** TEXT
- **Description:** Name of the Operating System's seller, for example Apple or Google.

### OSVersionNumber

- **Field API Name:** `ssot__OSVersionNumber__c`
- **Data Type:** TEXT
- **Description:** Version of the Operating System, for example Ventura 13.4.1 is a version number of the Mac operating system.

### PagePublicTitleName

- **Field API Name:** `ssot__PagePublicTitleName__c`
- **Data Type:** TEXT
- **Description:** The title displayed to users on the landing page where they viewed content.

### PageURL

- **Field API Name:** `ssot__PageURL__c`
- **Data Type:** TEXT
- **Description:** URL of the web page that was visited.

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

### PromotionName

- **Field API Name:** `ssot__PromotionName__c`
- **Data Type:** TEXT
- **Description:** Name of a Promotion.

### PromotionObjectId

- **Field API Name:** `ssot__PromotionObjectId__c`
- **Data Type:** TEXT
- **Description:** Identifies a record iin an object that can play the role of a Promotion, including: Digital Content, Electronic Media, or an Ad.

### ReferrerURL

- **Field API Name:** `ssot__ReferrerURL__c`
- **Data Type:** TEXT
- **Description:** The URL of the application that the user was using before being directed to the Software Application that generated this Engagement.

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

### WebpageType

- **Field API Name:** `ssot__WebpageType__c`
- **Data Type:** TEXT
- **Description:** Types of web pages useful for engagement tracking include: home page, product detail page, registration page, search page.

### WebSession

- **Field API Name:** `ssot__WebSession__c`
- **Data Type:** TEXT
- **Description:** Identifier for the Web Session used to group related Web Events together.
