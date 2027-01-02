---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e2b3d1ce3b4449199d4b43d0c1cd0b53b725a2852e6f742783e11a0903c696c
title: Web Search Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-websearchengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websearchengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c66d6e71f46380e4195acb766e883cc5ac3c03c196c4b96303d04a200040dad2
products:
  - Data 360
---
# Web Search Engagement DMO

## Object Properties

**Object API Name:** `ssot__WebSearchEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [SMS Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Device Application Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Social DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointsocialdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point App DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointappdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **MarketJourneyActivityId** has a FOREIGNKEY relationship with the [Market Journey Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketjourneyactivitydmo-dmo.md) `Id` field.
- **LeadlId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **EngagementPublicationId** has a FOREIGNKEY relationship with the [SMS Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smspublicationdmo-dmo.md) `Id` field.
- **EngagementPublicationId** has a FOREIGNKEY relationship with the [Email Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailpublicationdmo-dmo.md) `Id` field.
- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **MarketSegmentId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.
- **PersonalizationContentId** has a FOREIGNKEY relationship with the [Personalization Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationlogdmo-dmo.md) `Id` field.
- **UtmId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [ActionCadenceStepId](#actioncadencestepid)
- [BrowserName](#browsername)
- [BrowserRenderEngineName](#browserrenderenginename)
- [BrowserVendorName](#browservendorname)
- [BrowserVersionNumber](#browserversionnumber)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactPointId](#contactpointid)
- [CorrelationId](#correlationid)
- [CountryId](#countryid)
- [CountryRegionId](#countryregionid)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceCountryId](#devicecountryid)
- [DeviceIPAddress](#deviceipaddress)
- [DeviceLatitude](#devicelatitude)
- [DeviceLocaleId](#devicelocaleid)
- [DeviceLongitude](#devicelongitude)
- [DeviceModelName](#devicemodelname)
- [DevicePostalCode](#devicepostalcode)
- [DeviceType](#devicetype)
- [DeviceTypeTxt](#devicetypetxt)
- [DeviceVendorName](#devicevendorname)
- [DomainName](#domainname)
- [EngagementAssetId](#engagementassetid)
- [EngagementChannelActionId](#engagementchannelactionid)
- [EngagementChannelId](#engagementchannelid)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [EngagementDateTm](#engagementdatetm)
- [EngagementEventDirectionId](#engagementeventdirectionid)
- [EngagementNbr](#engagementnbr)
- [EngagementNotesTxt](#engagementnotestxt)
- [EngagementPublicationId](#engagementpublicationid)
- [EngagementType](#engagementtype)
- [EngagementTypeId](#engagementtypeid)
- [EngagementVehicleId](#engagementvehicleid)
- [EngmtChannelActionStatus](#engmtchannelactionstatus)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalEngagementActorId](#internalengagementactorid)
- [InternalOrganizationId](#internalorganizationid)
- [IPAddr](#ipaddr)
- [IsPageView](#ispageview)
- [IsRecognizedBrowser](#isrecognizedbrowser)
- [IsTestSend](#istestsend)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ContactPointId](#kq_contactpointid)
- [KQ_EngagementAssetId](#kq_engagementassetid)
- [KQ_EngagementChannelTypeId](#kq_engagementchanneltypeid)
- [KQ_EngagementPublicationId](#kq_engagementpublicationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LeadlId](#kq_leadlid)
- [KQ_MarketJourneyActivityId](#kq_marketjourneyactivityid)
- [KQ_MarketSegmentId](#kq_marketsegmentid)
- [KQ_PersonalizationContentId](#kq_personalizationcontentid)
- [KQ_SalesOrderId](#kq_salesorderid)
- [KQ_UtmId](#kq_utmid)
- [LastModifiedDate](#lastmodifieddate)
- [LeadlId](#leadlid)
- [LinkURL](#linkurl)
- [MarketAudienceId](#marketaudienceid)
- [MarketingEmailListId](#marketingemaillistid)
- [MarketJourneyActivityId](#marketjourneyactivityid)
- [MarketSegmentId](#marketsegmentid)
- [Name](#name)
- [OriginalSearchQueryText](#originalsearchquerytext)
- [OSModelName](#osmodelname)
- [OSName](#osname)
- [OSVendor](#osvendor)
- [OSVersionNumber](#osversionnumber)
- [PageId](#pageid)
- [PageName](#pagename)
- [PagePublicTitleName](#pagepublictitlename)
- [PageURL](#pageurl)
- [PerslServiceProviderName](#perslserviceprovidername)
- [PersonalizationContentId](#personalizationcontentid)
- [PersonalizationId](#personalizationid)
- [PersonalizationRequestId](#personalizationrequestid)
- [Referrer](#referrer)
- [ReferrerURL](#referrerurl)
- [RequestedResultQuantity](#requestedresultquantity)
- [ResultsReturnedQuantity](#resultsreturnedquantity)
- [SalesOrderId](#salesorderid)
- [ScreenHeightPixelsQuantity](#screenheightpixelsquantity)
- [ScreenWidthPixelsQuantity](#screenwidthpixelsquantity)
- [SearchEngineName](#searchenginename)
- [SearchFacetListText](#searchfacetlisttext)
- [SearchKeywordsTxt](#searchkeywordstxt)
- [SearchPageNumber](#searchpagenumber)
- [SearchQueryText](#searchquerytext)
- [SearchResultId](#searchresultid)
- [SentDateTm](#sentdatetm)
- [SessionId](#sessionid)
- [ShoppingCartId](#shoppingcartid)
- [TargetEngagementActorId](#targetengagementactorid)
- [TaskId](#taskid)
- [UIComponentId](#uicomponentid)
- [UserAgentText](#useragenttext)
- [UtmCampaignName](#utmcampaignname)
- [UtmContentDescription](#utmcontentdescription)
- [UtmId](#utmid)
- [UtmMediumName](#utmmediumname)
- [UtmSourceName](#utmsourcename)
- [UtmSourcePlatformName](#utmsourceplatformname)
- [UtmTermDescription](#utmtermdescription)
- [WebCookieId](#webcookieid)
- [WebpageType](#webpagetype)
- [WebSearchSortType](#websearchsorttype)
- [WebSearchType](#websearchtype)
- [WebSession](#websession)
- [WebSessionId](#websessionid)
- [WebsiteCatalogCategoryId](#websitecatalogcategoryid)
- [WebsiteId](#websiteid)
- [WebStoreId](#webstoreid)
- [WorkflowId](#workflowid)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ActionCadenceStepId

- **Field API Name:** `ssot__ActionCadenceStepId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BrowserName

- **Field API Name:** `ssot__BrowserName__c`
- **Data Type:** TEXT
- **Description:** Name of the client browser using the website, entered as free text.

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

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Case record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ContactPointId

- **Field API Name:** `ssot__ContactPointId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CorrelationId

- **Field API Name:** `ssot__CorrelationId__c`
- **Data Type:** TEXT
- **Description:** An ID generated in the client during a search or other engagement, that's  available in Engagement types that operate on search results.

### CountryId

- **Field API Name:** `ssot__CountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CountryRegionId

- **Field API Name:** `ssot__CountryRegionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time the record was originally created.

### DataSourceId

- **Field API Name:** `ssot__DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `ssot__DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceCountryId

- **Field API Name:** `ssot__DeviceCountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceIPAddress

- **Field API Name:** `ssot__DeviceIPAddress__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device ipaddress.

### DeviceLatitude

- **Field API Name:** `ssot__DeviceLatitude__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the device latitude. Do not include currency symbols or commas.

### DeviceLocaleId

- **Field API Name:** `ssot__DeviceLocaleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceLongitude

- **Field API Name:** `ssot__DeviceLongitude__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the device longitude. Do not include currency symbols or commas.

### DeviceModelName

- **Field API Name:** `ssot__DeviceModelName__c`
- **Data Type:** TEXT
- **Description:** Model name of the device used during the engagement.

### DevicePostalCode

- **Field API Name:** `ssot__DevicePostalCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device postal code.

### DeviceType

- **Field API Name:** `ssot__DeviceType__c`
- **Data Type:** TEXT
- **Description:** Type of device used during the engagement, such as mobile, tablet, or desktop.

### DeviceTypeTxt

- **Field API Name:** `ssot__DeviceTypeTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device type txt.

### DeviceVendorName

- **Field API Name:** `ssot__DeviceVendorName__c`
- **Data Type:** TEXT
- **Description:** Name of the maker of the device used in the engagement.

### DomainName

- **Field API Name:** `ssot__DomainName__c`
- **Data Type:** TEXT
- **Description:** Domain Name associated to the IP Address of the client.

### EngagementAssetId

- **Field API Name:** `ssot__EngagementAssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelActionId

- **Field API Name:** `ssot__EngagementChannelActionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelId

- **Field API Name:** `ssot__EngagementChannelId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelTypeId

- **Field API Name:** `ssot__EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementDateTm

- **Field API Name:** `ssot__EngagementDateTm__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the engagement date tm.

### EngagementEventDirectionId

- **Field API Name:** `ssot__EngagementEventDirectionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementNbr

- **Field API Name:** `ssot__EngagementNbr__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the engagement nbr.

### EngagementNotesTxt

- **Field API Name:** `ssot__EngagementNotesTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the engagement notes txt.

### EngagementPublicationId

- **Field API Name:** `ssot__EngagementPublicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementType

- **Field API Name:** `ssot__EngagementType__c`
- **Data Type:** TEXT
- **Description:** Stores an event type defined in a system in which the engagement events are captures.

### EngagementTypeId

- **Field API Name:** `ssot__EngagementTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementVehicleId

- **Field API Name:** `ssot__EngagementVehicleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngmtChannelActionStatus

- **Field API Name:** `ssot__EngmtChannelActionStatus__c`
- **Data Type:** TEXT
- **Description:** The result of the user's Action (browse, open, click), typically Success or Failure.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this WebSearchEngagement record. Maximum size is 36 characters.

### IndividualId

- **Field API Name:** `ssot__IndividualId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalEngagementActorId

- **Field API Name:** `ssot__InternalEngagementActorId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### InternalOrganizationId

- **Field API Name:** `ssot__InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### IPAddr

- **Field API Name:** `ssot__IPAddr__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the ipaddr.

### IsPageView

- **Field API Name:** `ssot__IsPageView__c`
- **Data Type:** TEXT
- **Description:** True if the event involved a user viewing the web page or App.

### IsRecognizedBrowser

- **Field API Name:** `ssot__IsRecognizedBrowser__c`
- **Data Type:** BOOLEAN
- **Description:** True if the user's browser is a known type.

### IsTestSend

- **Field API Name:** `ssot__IsTestSend__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is test send.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ContactPointId

- **Field API Name:** `KQ_ContactPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointId

### KQ_EngagementAssetId

- **Field API Name:** `KQ_EngagementAssetId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementAssetId

### KQ_EngagementChannelTypeId

- **Field API Name:** `KQ_EngagementChannelTypeId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementChannelTypeId

### KQ_EngagementPublicationId

- **Field API Name:** `KQ_EngagementPublicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for EngagementPublicationId

### KQ_Id

- **Field API Name:** `KQ_Id__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for Id

### KQ_IndividualId

- **Field API Name:** `KQ_IndividualId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for IndividualId

### KQ_LeadlId

- **Field API Name:** `KQ_LeadlId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for LeadlId

### KQ_MarketJourneyActivityId

- **Field API Name:** `KQ_MarketJourneyActivityId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketJourneyActivityId

### KQ_MarketSegmentId

- **Field API Name:** `KQ_MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for MarketSegmentId

### KQ_PersonalizationContentId

- **Field API Name:** `KQ_PersonalizationContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationContentId

### KQ_SalesOrderId

- **Field API Name:** `KQ_SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderId

### KQ_UtmId

- **Field API Name:** `KQ_UtmId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtmId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LeadlId

- **Field API Name:** `ssot__LeadlId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LinkURL

- **Field API Name:** `ssot__LinkURL__c`
- **Data Type:** TEXT
- **Description:** The URL for link url.

### MarketAudienceId

- **Field API Name:** `ssot__MarketAudienceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MarketingEmailListId

- **Field API Name:** `ssot__MarketingEmailListId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MarketJourneyActivityId

- **Field API Name:** `ssot__MarketJourneyActivityId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### MarketSegmentId

- **Field API Name:** `ssot__MarketSegmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### OriginalSearchQueryText

- **Field API Name:** `ssot__OriginalSearchQueryText__c`
- **Data Type:** TEXT
- **Description:** If the user entered a partial search and chose a displayed result to complete their search, this field stores the original search, and SearchQuery stores the partial search query they chose.

### OSModelName

- **Field API Name:** `ssot__OSModelName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the osmodel name.

### OSName

- **Field API Name:** `ssot__OSName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the osname.

### OSVendor

- **Field API Name:** `ssot__OSVendor__c`
- **Data Type:** TEXT
- **Description:** Name of the Operating System's seller, for example Apple or Google.

### OSVersionNumber

- **Field API Name:** `ssot__OSVersionNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the osversion number.

### PageId

- **Field API Name:** `ssot__PageId__c`
- **Data Type:** TEXT
- **Description:** Unique Id of the web page the user viewed when the engagement was recorded.

### PageName

- **Field API Name:** `ssot__PageName__c`
- **Data Type:** TEXT
- **Description:** The name of the web page where the engagement user viewed content.

### PagePublicTitleName

- **Field API Name:** `ssot__PagePublicTitleName__c`
- **Data Type:** TEXT
- **Description:** The title displayed to users on the landing page where they viewed content.

### PageURL

- **Field API Name:** `ssot__PageURL__c`
- **Data Type:** TEXT
- **Description:** The URL of the page the user accessed.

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

### Referrer

- **Field API Name:** `ssot__Referrer__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the referrer.

### ReferrerURL

- **Field API Name:** `ssot__ReferrerURL__c`
- **Data Type:** TEXT
- **Description:** URL of the referrer website.

### RequestedResultQuantity

- **Field API Name:** `ssot__RequestedResultQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of search results requested.

### ResultsReturnedQuantity

- **Field API Name:** `ssot__ResultsReturnedQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The number of search results returned.

### SalesOrderId

- **Field API Name:** `ssot__SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ScreenHeightPixelsQuantity

- **Field API Name:** `ssot__ScreenHeightPixelsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Screen height in pixels.

### ScreenWidthPixelsQuantity

- **Field API Name:** `ssot__ScreenWidthPixelsQuantity__c`
- **Data Type:** DOUBLE
- **Description:** Screen width in pixels.

### SearchEngineName

- **Field API Name:** `ssot__SearchEngineName__c`
- **Data Type:** TEXT
- **Description:** Name of the Search engine used, entered as free text.

### SearchFacetListText

- **Field API Name:** `ssot__SearchFacetListText__c`
- **Data Type:** TEXT
- **Description:** A list of values provided or chosen by a user, and supplied as parameters to the search query. Examples can be Red, Blue and Green if searching by Color.

### SearchKeywordsTxt

- **Field API Name:** `ssot__SearchKeywordsTxt__c`
- **Data Type:** TEXT
- **Description:** Keywords used when searching.

### SearchPageNumber

- **Field API Name:** `ssot__SearchPageNumber__c`
- **Data Type:** DOUBLE
- **Description:** Page number of the search results based on pagination. In WebSearchEngagement, it indicates which page from an earlier search result the search was initiated. In ProductBrowseEngagement, it indicates which page in the displayed set the user browsed.

### SearchQueryText

- **Field API Name:** `ssot__SearchQueryText__c`
- **Data Type:** TEXT
- **Description:** The search query which was entered by the user at the start of the session. If the user enters a partial search and chooses a displayed result, this field stores the chosen partial search, and the Original Search Query field stores the original search.

### SearchResultId

- **Field API Name:** `ssot__SearchResultId__c`
- **Data Type:** TEXT
- **Description:** A context ID that relates a user's search and any actions taken upon the results returned by that search.

### SentDateTm

- **Field API Name:** `ssot__SentDateTm__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the sent date tm.

### SessionId

- **Field API Name:** `ssot__SessionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShoppingCartId

- **Field API Name:** `ssot__ShoppingCartId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TargetEngagementActorId

- **Field API Name:** `ssot__TargetEngagementActorId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TaskId

- **Field API Name:** `ssot__TaskId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### UIComponentId

- **Field API Name:** `ssot__UIComponentId__c`
- **Data Type:** TEXT
- **Description:** A GUID that uniqley identifies a UI component on the page the user viewed.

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

### WebCookieId

- **Field API Name:** `ssot__WebCookieId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### WebpageType

- **Field API Name:** `ssot__WebpageType__c`
- **Data Type:** TEXT
- **Description:** Types of pages a website. Examples include: Home, Landing, and CMS Content.

### WebSearchSortType

- **Field API Name:** `ssot__WebSearchSortType__c`
- **Data Type:** TEXT
- **Description:** Sort types for web search include ascending/descending, and sort by name.

### WebSearchType

- **Field API Name:** `ssot__WebSearchType__c`
- **Data Type:** TEXT
- **Description:** Types of web search are: SKU (product), Regular (any other Content item), or Type Tolerant.

### WebSession

- **Field API Name:** `ssot__WebSession__c`
- **Data Type:** TEXT
- **Description:** Identifier for the web session associated with the engagement.

### WebSessionId

- **Field API Name:** `ssot__WebSessionId__c`
- **Data Type:** TEXT
- **Description:** Identifier for the Web Session used to group related Web Events together.

### WebsiteCatalogCategoryId

- **Field API Name:** `ssot__WebsiteCatalogCategoryId__c`
- **Data Type:** TEXT
- **Description:** Values of category are variable depending on the business purpose of the website. For eCommerce, CatalogCategory values would relate to products (Jeans, shoes). If healthcare, then examples are: diagnosis, treatment.

### WebsiteId

- **Field API Name:** `ssot__WebsiteId__c`
- **Data Type:** TEXT
- **Description:** A site that's  hosted on the internet.

### WebStoreId

- **Field API Name:** `ssot__WebStoreId__c`
- **Data Type:** TEXT
- **Description:** A website by means of which goods, services, or software may be purchased or obtained.

### WorkflowId

- **Field API Name:** `ssot__WorkflowId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
