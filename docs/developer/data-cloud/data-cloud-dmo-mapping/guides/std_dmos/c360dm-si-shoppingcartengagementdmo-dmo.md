---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4da6ce1f3ac046a1a31e05b9f296e21275c9e4e22f97df175f82d6c52a88605
title: Shopping Cart Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-shoppingcartengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-shoppingcartengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14059398a8e115b3d987081e25a048598dda34710baeb814ffffa89c50fb3874
products:
  - Data 360
---
# Shopping Cart Engagement DMO

## Object Properties

**Object API Name:** `ssot__ShoppingCartEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [SMS Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.
- **MarketJourneyActivityId** has a FOREIGNKEY relationship with the [Market Journey Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketjourneyactivitydmo-dmo.md) `Id` field.
- **LeadlId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **EngagementPublicationId** has a FOREIGNKEY relationship with the [SMS Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smspublicationdmo-dmo.md) `Id` field.
- **EngagementPublicationId** has a FOREIGNKEY relationship with the [Email Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailpublicationdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Bundle Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bundleproductdmo-dmo.md) `Id` field.
- **MarketSegmentId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.
- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Master Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-masterproductdmo-dmo.md) `Id` field.
- **ProductId** has a FOREIGNKEY relationship with the [Goods Product DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-goodsproductdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Social DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointsocialdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point App DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointappdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Device Application Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.md) `Id` field.
- **UtmId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [ActionCadenceStepId](#actioncadencestepid)
- [AdjustedTotalProductAmount](#adjustedtotalproductamount)
- [BrowserName](#browsername)
- [BrowserRenderEngineName](#browserrenderenginename)
- [BrowserVendorName](#browservendorname)
- [BrowserVersionNumber](#browserversionnumber)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [CheckoutId](#checkoutid)
- [ContactPointId](#contactpointid)
- [CorrelationId](#correlationid)
- [CreatedDate](#createddate)
- [CurrencyId](#currencyid)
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
- [DeviceVendorName](#devicevendorname)
- [EngagementAssetId](#engagementassetid)
- [EngagementChannelActionId](#engagementchannelactionid)
- [EngagementChannelActionStatus](#engagementchannelactionstatus)
- [EngagementChannelId](#engagementchannelid)
- [EngagementChannelTypeId](#engagementchanneltypeid)
- [EngagementDateTm](#engagementdatetm)
- [EngagementEventDirectionId](#engagementeventdirectionid)
- [EngagementNbr](#engagementnbr)
- [EngagementNotesTxt](#engagementnotestxt)
- [EngagementPublicationId](#engagementpublicationid)
- [EngagementTypeId](#engagementtypeid)
- [EngagementVehicleId](#engagementvehicleid)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalEngagementActorId](#internalengagementactorid)
- [InternalOrganizationId](#internalorganizationid)
- [IsGiftOrder](#isgiftorder)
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
- [KQ_ProductId](#kq_productid)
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
- [NetOrderAmount](#netorderamount)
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
- [ProductBrandName](#productbrandname)
- [ProductCategoryName](#productcategoryname)
- [ProductColorName](#productcolorname)
- [ProductDisplayPosition](#productdisplayposition)
- [ProductDisplayPositionNumber](#productdisplaypositionnumber)
- [ProductId](#productid)
- [ProductImageURL](#productimageurl)
- [ProductPriceAmount](#productpriceamount)
- [ProductQuantity](#productquantity)
- [ProductSKU](#productsku)
- [ProductSKUNumber](#productskunumber)
- [ProductStyleName](#productstylename)
- [ProductViewURL](#productviewurl)
- [PromotionCouponId](#promotioncouponid)
- [Referrer](#referrer)
- [ReferrerURL](#referrerurl)
- [SalesChannelId](#saleschannelid)
- [SalesOrderId](#salesorderid)
- [ScreenHeightPixelsQuantity](#screenheightpixelsquantity)
- [ScreenWidthPixelsQuantity](#screenwidthpixelsquantity)
- [SearchResultId](#searchresultid)
- [SearchResultPageNumber](#searchresultpagenumber)
- [SearchResultPositionInPageNumber](#searchresultpositioninpagenumber)
- [SearchResultPositionNumber](#searchresultpositionnumber)
- [SearchResultTitleText](#searchresulttitletext)
- [SentDateTm](#sentdatetm)
- [SessionId](#sessionid)
- [ShoppingCartEventTypeId](#shoppingcarteventtypeid)
- [ShoppingCartId](#shoppingcartid)
- [TargetEngagementActorId](#targetengagementactorid)
- [TaskId](#taskid)
- [TotalAdjustmentAmount](#totaladjustmentamount)
- [TotalDeliveryAmount](#totaldeliveryamount)
- [TotalProductAmount](#totalproductamount)
- [TotalProductQuantity](#totalproductquantity)
- [TotalProductTaxAmount](#totalproducttaxamount)
- [TotalTaxAmount](#totaltaxamount)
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
- [WebSession](#websession)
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

### AdjustedTotalProductAmount

- **Field API Name:** `ssot__AdjustedTotalProductAmount__c`
- **Data Type:** DOUBLE
- **Description:** Price of all cart items, after applying discounts and coupons (Total Product Amount: Total Adjustment Amount).

### BrowserName

- **Field API Name:** `ssot__BrowserName__c`
- **Data Type:** TEXT
- **Description:** Name of the browser used during the engagement.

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

### CheckoutId

- **Field API Name:** `ssot__CheckoutId__c`
- **Data Type:** TEXT
- **Description:** Identifies an instance of the Checkout process that resulted in the Shopping Cart.

### ContactPointId

- **Field API Name:** `ssot__ContactPointId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### CorrelationId

- **Field API Name:** `ssot__CorrelationId__c`
- **Data Type:** TEXT
- **Description:** An ID generated in the client during a search or other engagement, that's  available in Engagement types that operate on search results.

### CreatedDate

- **Field API Name:** `ssot__CreatedDate__c`
- **Data Type:** DATETIME
- **Description:** Date and time when this record was created.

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

### DeviceVendorName

- **Field API Name:** `ssot__DeviceVendorName__c`
- **Data Type:** TEXT
- **Description:** Name of the maker of the device used in the engagement.

### EngagementAssetId

- **Field API Name:** `ssot__EngagementAssetId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelActionId

- **Field API Name:** `ssot__EngagementChannelActionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementChannelActionStatus

- **Field API Name:** `ssot__EngagementChannelActionStatus__c`
- **Data Type:** TEXT
- **Description:** The result of the user's Action (browse, open, click), typically Success or Failure.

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

### EngagementTypeId

- **Field API Name:** `ssot__EngagementTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### EngagementVehicleId

- **Field API Name:** `ssot__EngagementVehicleId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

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
- **Description:** Required. A unique, system-generated identifier for this ShoppingCartEngagement record. Maximum size is 36 characters.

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

### IsGiftOrder

- **Field API Name:** `ssot__IsGiftOrder__c`
- **Data Type:** TEXT
- **Description:** Is the whole order a gift order.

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

### KQ_ProductId

- **Field API Name:** `KQ_ProductId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ProductId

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
- **Description:** Date and time when a user last modified this record.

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

### NetOrderAmount

- **Field API Name:** `ssot__NetOrderAmount__c`
- **Data Type:** DOUBLE
- **Description:** Cart order price after applying coupons, promotions and adjustments, and including taxes and shipping.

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
- **Description:** A unique, system-generated identifier for this record.

### PersonalizationId

- **Field API Name:** `ssot__PersonalizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### PersonalizationRequestId

- **Field API Name:** `ssot__PersonalizationRequestId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ProductBrandName

- **Field API Name:** `ssot__ProductBrandName__c`
- **Data Type:** TEXT
- **Description:** What is the brand of the product. For example, Snike shoes.

### ProductCategoryName

- **Field API Name:** `ssot__ProductCategoryName__c`
- **Data Type:** TEXT
- **Description:** Classes of products (shoes, hats) within a larger catalog.

### ProductColorName

- **Field API Name:** `ssot__ProductColorName__c`
- **Data Type:** TEXT
- **Description:** The product color variant displayed on the search result.

### ProductDisplayPosition

- **Field API Name:** `ssot__ProductDisplayPosition__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the product display position. Do not include currency symbols or commas.

### ProductDisplayPositionNumber

- **Field API Name:** `ssot__ProductDisplayPositionNumber__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the product display position number. Do not include currency symbols or commas.

### ProductId

- **Field API Name:** `ssot__ProductId__c`
- **Data Type:** TEXT
- **Description:** What is intended to be sold. For example, goods, services, bundles, made to order products.

### ProductImageURL

- **Field API Name:** `ssot__ProductImageURL__c`
- **Data Type:** TEXT
- **Description:** link to a page that hosts a product photo or image.

### ProductPriceAmount

- **Field API Name:** `ssot__ProductPriceAmount__c`
- **Data Type:** DOUBLE
- **Description:** The product price displayed on the search result.

### ProductQuantity

- **Field API Name:** `ssot__ProductQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The product package quantity displayed on the search result.

### ProductSKU

- **Field API Name:** `ssot__ProductSKU__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product sku.

### ProductSKUNumber

- **Field API Name:** `ssot__ProductSKUNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the product skunumber.

### ProductStyleName

- **Field API Name:** `ssot__ProductStyleName__c`
- **Data Type:** TEXT
- **Description:** The product style displayed on the search result.

### ProductViewURL

- **Field API Name:** `ssot__ProductViewURL__c`
- **Data Type:** TEXT
- **Description:** Link to detail page about a product that was displayed.

### PromotionCouponId

- **Field API Name:** `ssot__PromotionCouponId__c`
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

### SalesChannelId

- **Field API Name:** `ssot__SalesChannelId__c`
- **Data Type:** TEXT
- **Description:** Which channel is used to sell goods. For example, Web Store, Retail Store, Street Faire.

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

### SearchResultId

- **Field API Name:** `ssot__SearchResultId__c`
- **Data Type:** TEXT
- **Description:** A context ID that relates a user's search and any actions taken upon the results returned by that search.

### SearchResultPageNumber

- **Field API Name:** `ssot__SearchResultPageNumber__c`
- **Data Type:** DOUBLE
- **Description:** The page number of the search results based on pagination.

### SearchResultPositionInPageNumber

- **Field API Name:** `ssot__SearchResultPositionInPageNumber__c`
- **Data Type:** DOUBLE
- **Description:** The position of the result in a particular page.

### SearchResultPositionNumber

- **Field API Name:** `ssot__SearchResultPositionNumber__c`
- **Data Type:** DOUBLE
- **Description:** The absolute position in the backend result set (product or component).

### SearchResultTitleText

- **Field API Name:** `ssot__SearchResultTitleText__c`
- **Data Type:** TEXT
- **Description:** Title of a search result.

### SentDateTm

- **Field API Name:** `ssot__SentDateTm__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the sent date tm.

### SessionId

- **Field API Name:** `ssot__SessionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShoppingCartEventTypeId

- **Field API Name:** `ssot__ShoppingCartEventTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ShoppingCartId

- **Field API Name:** `ssot__ShoppingCartId__c`
- **Data Type:** TEXT
- **Description:** Facilitates the purchase of a product or service, customers can select, review, and modify items in a shopping cart before placing a sales order.

### TargetEngagementActorId

- **Field API Name:** `ssot__TargetEngagementActorId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TaskId

- **Field API Name:** `ssot__TaskId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TotalAdjustmentAmount

- **Field API Name:** `ssot__TotalAdjustmentAmount__c`
- **Data Type:** DOUBLE
- **Description:** Sum of Total Adjustment Amount on all cart items.

### TotalDeliveryAmount

- **Field API Name:** `ssot__TotalDeliveryAmount__c`
- **Data Type:** DOUBLE
- **Description:** Sum of Delivery Cost Amount on all cart items.

### TotalProductAmount

- **Field API Name:** `ssot__TotalProductAmount__c`
- **Data Type:** DOUBLE
- **Description:** Sum of Total Unit Price Amount and Total Adjustment Tax Amount on all line items.

### TotalProductQuantity

- **Field API Name:** `ssot__TotalProductQuantity__c`
- **Data Type:** DOUBLE
- **Description:** The total quantity of products on all line items.

### TotalProductTaxAmount

- **Field API Name:** `ssot__TotalProductTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** The total taxes for all product on the cart order.

### TotalTaxAmount

- **Field API Name:** `ssot__TotalTaxAmount__c`
- **Data Type:** DOUBLE
- **Description:** Sum of Total Product Tax Amount on all cart items, net of adjustments.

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

### WebSession

- **Field API Name:** `ssot__WebSession__c`
- **Data Type:** TEXT
- **Description:** Identifier for the web session associated with the engagement.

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
