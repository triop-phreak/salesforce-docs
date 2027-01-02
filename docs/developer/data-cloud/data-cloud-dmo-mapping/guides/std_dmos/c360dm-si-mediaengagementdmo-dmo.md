---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 934ac9419bee237fc087136e928e62e10e24d292654b9f0fdf02256a6e0b81e6
title: Media Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-mediaengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-mediaengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f6210410d90429b167d96d8962cfd69acf339cc9139243597d9e8d5e91b0757
products:
  - Data 360
---
# Media Engagement DMO

## Object Properties

**Object API Name:** `ssot__MediaEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **PersonalizationContentId** has a FOREIGNKEY relationship with the [Personalization Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationlogdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **UtmId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **DigitalContentId** has a FOREIGNKEY relationship with the [Digital Content DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-digitalcontentdmo-dmo.md) `Id` field.
- **EngagementChannelActionId** has a FOREIGNKEY relationship with the [Engagement Channel Action DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchannelactiondmo-dmo.md) `Id` field.
- **ElectronicMediaId** has a FOREIGNKEY relationship with the [Electronic Media DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-electronicmediadmo-dmo.md) `Id` field.
- **DeviceLocaleId** has a FOREIGNKEY relationship with the [Locale DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-localedmo-dmo.md) `Id` field.


## Fields

- [BrowserName](#browsername)
- [BrowserRenderEngineName](#browserrenderenginename)
- [BrowserVendorName](#browservendorname)
- [BrowserVersionNumber](#browserversionnumber)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceCountry](#devicecountry)
- [DeviceCountyRegion](#devicecountyregion)
- [DeviceLatitude](#devicelatitude)
- [DeviceLocaleId](#devicelocaleid)
- [DeviceLongitude](#devicelongitude)
- [DeviceModelName](#devicemodelname)
- [DeviceOSName](#deviceosname)
- [DeviceOSVersionNumber](#deviceosversionnumber)
- [DeviceStateProvinceName](#devicestateprovincename)
- [DeviceType](#devicetype)
- [DeviceVendorName](#devicevendorname)
- [DigitalContentId](#digitalcontentid)
- [ElectronicMediaId](#electronicmediaid)
- [EngagementChannelAction](#engagementchannelaction)
- [EngagementChannelActionId](#engagementchannelactionid)
- [EngagementChannelType](#engagementchanneltype)
- [EngagementDateTime](#engagementdatetime)
- [EngagementType](#engagementtype)
- [EventLocalDate](#eventlocaldate)
- [EventLocalDateTime](#eventlocaldatetime)
- [EventLocalHourNumber](#eventlocalhournumber)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalOrganizationId](#internalorganizationid)
- [IsPageView](#ispageview)
- [IsRecognizedBrowser](#isrecognizedbrowser)
- [IsVisible](#isvisible)
- [KQ_DeviceLocaleId](#kq_devicelocaleid)
- [KQ_DigitalContentId](#kq_digitalcontentid)
- [KQ_ElectronicMediaId](#kq_electronicmediaid)
- [KQ_EngagementChannelActionId](#kq_engagementchannelactionid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_PersonalizationContentId](#kq_personalizationcontentid)
- [KQ_UtmId](#kq_utmid)
- [OSModelName](#osmodelname)
- [OSVendor](#osvendor)
- [PagePublicTitleName](#pagepublictitlename)
- [PageURL](#pageurl)
- [PerslServiceProviderName](#perslserviceprovidername)
- [PersonalizationContentId](#personalizationcontentid)
- [PersonalizationId](#personalizationid)
- [PersonalizationRequestId](#personalizationrequestid)
- [ReferrerURL](#referrerurl)
- [SoftwareApplicationId](#softwareapplicationid)
- [TimeZone](#timezone)
- [UserAgentText](#useragenttext)
- [UserName](#username)
- [UtmCampaignName](#utmcampaignname)
- [UtmContentDescription](#utmcontentdescription)
- [UtmId](#utmid)
- [UtmMediumName](#utmmediumname)
- [UtmSourceName](#utmsourcename)
- [UtmSourcePlatformName](#utmsourceplatformname)
- [UtmTermDescription](#utmtermdescription)
- [VideoCompletedPercent](#videocompletedpercent)
- [VideoDurationMinutes](#videodurationminutes)
- [VideoElapsedTimeMinutes](#videoelapsedtimeminutes)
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

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceCountry

- **Field API Name:** `ssot__DeviceCountry__c`
- **Data Type:** TEXT
- **Description:** The country of the computing device's geographic coordinates at the time of the session.

### DeviceCountyRegion

- **Field API Name:** `ssot__DeviceCountyRegion__c`
- **Data Type:** TEXT
- **Description:** Areas within a County, such as cities, towns, municipalities, and boroughs.

### DeviceLatitude

- **Field API Name:** `ssot__DeviceLatitude__c`
- **Data Type:** DOUBLE
- **Description:** North/south geographic coordinate of a user's device during a session.

### DeviceLocaleId

- **Field API Name:** `ssot__DeviceLocaleId__c`
- **Data Type:** TEXT
- **Description:** A geographic or political region that shares the same language and customs. Users of a software app often set their locale. Examples are en-US or fr-CH which are locales for english US or french Switzerland respectively.

### DeviceLongitude

- **Field API Name:** `ssot__DeviceLongitude__c`
- **Data Type:** DOUBLE
- **Description:** East/west geographic coordinate of a user's device during a session.

### DeviceModelName

- **Field API Name:** `ssot__DeviceModelName__c`
- **Data Type:** TEXT
- **Description:** Name of the Device Model Name Iphone 14, Samsung.

### DeviceOSName

- **Field API Name:** `ssot__DeviceOSName__c`
- **Data Type:** TEXT
- **Description:** Operating System name of the client device using the website or application.

### DeviceOSVersionNumber

- **Field API Name:** `ssot__DeviceOSVersionNumber__c`
- **Data Type:** TEXT
- **Description:** Version of the Operating System, for example Ventura 13.4.1 is a version number of the Mac operating system.

### DeviceStateProvinceName

- **Field API Name:** `ssot__DeviceStateProvinceName__c`
- **Data Type:** TEXT
- **Description:** Reference to the state the city is part of. For example, California.

### DeviceType

- **Field API Name:** `ssot__DeviceType__c`
- **Data Type:** TEXT
- **Description:** Types of devices include mobile phones, wearables, smart TVs, watches and browsers.

### DeviceVendorName

- **Field API Name:** `ssot__DeviceVendorName__c`
- **Data Type:** TEXT
- **Description:** Manufacturer or seller of the user's computing device.

### DigitalContentId

- **Field API Name:** `ssot__DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** A media article or other content that was viewed by the MediaEngagement use.

### ElectronicMediaId

- **Field API Name:** `ssot__ElectronicMediaId__c`
- **Data Type:** TEXT
- **Description:** Reference to the Electronic media: Text, voice, image or video data.

### EngagementChannelAction

- **Field API Name:** `ssot__EngagementChannelAction__c`
- **Data Type:** TEXT
- **Description:** Action taken within the engagement channel, such as open, click, or unsubscribe.

### EngagementChannelActionId

- **Field API Name:** `ssot__EngagementChannelActionId__c`
- **Data Type:** TEXT
- **Description:** An activity that can be performed for an Engagement Channel Type, For example, for the Video Engagement  value is start, paused, stop or the appropriate value. For web it is Viewed, Saveforlater, Bookmarked.

### EngagementChannelType

- **Field API Name:** `ssot__EngagementChannelType__c`
- **Data Type:** TEXT
- **Description:** A means by which a engagement is happening for example an In App /Webpage/Email/call/In-person.

### EngagementDateTime

- **Field API Name:** `ssot__EngagementDateTime__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the Engagement/Channel Action. For certain Engagement Vehicles types, this can be different than the system datetime when the record is stored.

### EngagementType

- **Field API Name:** `ssot__EngagementType__c`
- **Data Type:** TEXT
- **Description:** Stores an event type defined in a system in which the engagement events are captures.

### EventLocalDate

- **Field API Name:** `EventLocalDate__c`
- **Data Type:** DATEONLY
- **Description:** Local date when the event occurred in the user's timezone.

### EventLocalDateTime

- **Field API Name:** `ssot__EventLocalDateTime__c`
- **Data Type:** DATETIME
- **Description:** Local DateTime when the event Occurred in User timezone.

### EventLocalHourNumber

- **Field API Name:** `EventLocalHourNumber__c`
- **Data Type:** DOUBLE
- **Description:** Local hour of the day (0 to 23) when the event occurred in the user's timezone.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this MediaEngagement record. Maximum size is 15 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** Required. The unique identifier for the related Individual record. Maximum size is 15 characters.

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

### IsVisible

- **Field API Name:** `ssot__IsVisible__c`
- **Data Type:** BOOLEAN
- **Description:** True if the media was visible at the time of the engagement event.

### KQ_DeviceLocaleId

- **Field API Name:** `KQ_DeviceLocaleId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DeviceLocaleId

### KQ_DigitalContentId

- **Field API Name:** `KQ_DigitalContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DigitalContentId

### KQ_ElectronicMediaId

- **Field API Name:** `KQ_ElectronicMediaId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ElectronicMediaId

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

### KQ_UtmId

- **Field API Name:** `KQ_UtmId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtmId

### OSModelName

- **Field API Name:** `ssot__OSModelName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the osmodel name.

### OSVendor

- **Field API Name:** `ssot__OSVendor__c`
- **Data Type:** TEXT
- **Description:** Name of the Operating System's seller, for example Apple or Google.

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

### ReferrerURL

- **Field API Name:** `ssot__ReferrerURL__c`
- **Data Type:** TEXT
- **Description:** The URL of the application that the user was using before being directed to the Software Application that generated this Engagement.

### SoftwareApplicationId

- **Field API Name:** `ssot__SoftwareApplicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TimeZone

- **Field API Name:** `ssot__TimeZone__c`
- **Data Type:** TEXT
- **Description:** Store the abbreviation of the timezone to support standard offset from UTC.

### UserAgentText

- **Field API Name:** `ssot__UserAgentText__c`
- **Data Type:** TEXT
- **Description:** A field in HTTP requests, email envelopes and other communication protocols that can be decomposed into data such as browser type, device type and other data.

### UserName

- **Field API Name:** `ssot__UserName__c`
- **Data Type:** TEXT
- **Description:** Unique id that identifies a user on the Application on which engagement happened. For example, this can be registered with xyz@gmail.com as user ID.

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

### VideoCompletedPercent

- **Field API Name:** `ssot__VideoCompletedPercent__c`
- **Data Type:** DOUBLE
- **Description:** What percentage of the total video was viewed as of the time of the engagement event.

### VideoDurationMinutes

- **Field API Name:** `ssot__VideoDurationMinutes__c`
- **Data Type:** DOUBLE
- **Description:** The total length of the video in minutes.

### VideoElapsedTimeMinutes

- **Field API Name:** `ssot__VideoElapsedTimeMinutes__c`
- **Data Type:** DOUBLE
- **Description:** How many minutes of the video have displayed at the time of the engagement event.

### WebpageType

- **Field API Name:** `ssot__WebpageType__c`
- **Data Type:** TEXT
- **Description:** Types of web pages useful for engagement tracking include: home page, product detail page, registration page, search page.

### WebSession

- **Field API Name:** `ssot__WebSession__c`
- **Data Type:** TEXT
- **Description:** Identifier for the Web Session used to group related Web Events together.
