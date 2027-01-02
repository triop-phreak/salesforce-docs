---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48576a0ea8c3630b2df756f95b8b09e872c5d2c38e7ebdb0efba2ef633884458
title: Website Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-websiteengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websiteengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 59ed570b21172fc9ad0df7f7af6e5aff59e15c965e1edfdf30531cb2afd4a269
products:
  - Data 360
---
# Website Engagement DMO

## Object Properties

**Object API Name:** `ssot__WebsiteEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **WebsitePublicationId** has a FOREIGNKEY relationship with the [Website Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websitepublicationdmo-dmo.md) `Id` field.
- **ParentWebsitePublicationId** has a FOREIGNKEY relationship with the [Website Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-websitepublicationdmo-dmo.md) `Id` field.
- **PersonalizationContentId** has a FOREIGNKEY relationship with the [Personalization Log DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-personalizationlogdmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [SMS Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Device Application Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Social DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointsocialdmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **EngagementPublicationId** has a FOREIGNKEY relationship with the [SMS Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smspublicationdmo-dmo.md) `Id` field.
- **EngagementPublicationId** has a FOREIGNKEY relationship with the [Email Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailpublicationdmo-dmo.md) `Id` field.
- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **MarketSegmentId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.
- **MarketJourneyActivityId** has a FOREIGNKEY relationship with the [Market Journey Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketjourneyactivitydmo-dmo.md) `Id` field.
- **LeadlId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point App DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointappdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **UtmId** has a FOREIGNKEY relationship with the [Campaign DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-campaigndmo-dmo.md) `Id` field.
- **OfferTreatmentId** has a FOREIGNKEY relationship with the [Offer Treatment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offertreatmentdmo-dmo.md) `Id` field.
- **OfferId** has a FOREIGNKEY relationship with the [Offer DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-offerdmo-dmo.md) `Id` field.
- **PromotionId** has a FOREIGNKEY relationship with the [Promotion DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-promotiondmo-dmo.md) `Id` field.
- **ConversationId** has a FOREIGNKEY relationship with the [Conversation DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-conversationdmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [ActionCadenceStepId](#actioncadencestepid)
- [AnchorLinkId](#anchorlinkid)
- [AnchorLinkLabelText](#anchorlinklabeltext)
- [AnchorLinkRelText](#anchorlinkreltext)
- [AnchorLinkTargetText](#anchorlinktargettext)
- [AnchorReferrerPolicyText](#anchorreferrerpolicytext)
- [BrowserName](#browsername)
- [BrowserRenderEngineName](#browserrenderenginename)
- [BrowserVendorName](#browservendorname)
- [BrowserVersionNumber](#browserversionnumber)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ContactPointId](#contactpointid)
- [ConversationId](#conversationid)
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
- [DeviceOSName](#deviceosname)
- [DevicePostalCode](#devicepostalcode)
- [DeviceTypeTxt](#devicetypetxt)
- [DeviceVendorName](#devicevendorname)
- [DisplayButtonId](#displaybuttonid)
- [DisplayButtonLabelText](#displaybuttonlabeltext)
- [DisplayButtonTypeName](#displaybuttontypename)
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
- [EngagementTimeMilliseconds](#engagementtimemilliseconds)
- [EngagementTypeId](#engagementtypeid)
- [EngagementVehicleId](#engagementvehicleid)
- [EngmtChannelActionStatus](#engmtchannelactionstatus)
- [ExternalRecordId](#externalrecordid)
- [ExternalSourceId](#externalsourceid)
- [FileExtensionText](#fileextensiontext)
- [FileName](#filename)
- [FormDestinationURL](#formdestinationurl)
- [FormId](#formid)
- [FormName](#formname)
- [FormSubmitText](#formsubmittext)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalEngagementActorId](#internalengagementactorid)
- [InternalOrganizationId](#internalorganizationid)
- [IPAddr](#ipaddr)
- [IsOutbound](#isoutbound)
- [IsPageView](#ispageview)
- [IsRecognizedBrowser](#isrecognizedbrowser)
- [IsTestSend](#istestsend)
- [ItemListId](#itemlistid)
- [ItemListName](#itemlistname)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ContactPointId](#kq_contactpointid)
- [KQ_ConversationId](#kq_conversationid)
- [KQ_EngagementAssetId](#kq_engagementassetid)
- [KQ_EngagementChannelTypeId](#kq_engagementchanneltypeid)
- [KQ_EngagementPublicationId](#kq_engagementpublicationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LeadlId](#kq_leadlid)
- [KQ_MarketJourneyActivityId](#kq_marketjourneyactivityid)
- [KQ_MarketSegmentId](#kq_marketsegmentid)
- [KQ_OfferId](#kq_offerid)
- [KQ_OfferTreatmentId](#kq_offertreatmentid)
- [KQ_ParentWebsitePublicationId](#kq_parentwebsitepublicationid)
- [KQ_PersonalizationContentId](#kq_personalizationcontentid)
- [KQ_PromotionId](#kq_promotionid)
- [KQ_SalesOrderId](#kq_salesorderid)
- [KQ_UtmId](#kq_utmid)
- [KQ_WebsitePublicationId](#kq_websitepublicationid)
- [LastModifiedDate](#lastmodifieddate)
- [LeadlId](#leadlid)
- [LinkClassesText](#linkclassestext)
- [LinkDomainName](#linkdomainname)
- [LinkURL](#linkurl)
- [MarketAudienceId](#marketaudienceid)
- [MarketingEmailListId](#marketingemaillistid)
- [MarketJourneyActivityId](#marketjourneyactivityid)
- [MarketSegmentId](#marketsegmentid)
- [Name](#name)
- [OfferId](#offerid)
- [OfferTreatmentId](#offertreatmentid)
- [OSModelName](#osmodelname)
- [OSName](#osname)
- [OSVendor](#osvendor)
- [OSVersionNumber](#osversionnumber)
- [PageId](#pageid)
- [PageName](#pagename)
- [PagePublicTitleName](#pagepublictitlename)
- [PageURL](#pageurl)
- [ParentWebsitePublicationId](#parentwebsitepublicationid)
- [PerslServiceProviderName](#perslserviceprovidername)
- [PersonalizationContentId](#personalizationcontentid)
- [PersonalizationId](#personalizationid)
- [PersonalizationRequestId](#personalizationrequestid)
- [PromotionId](#promotionid)
- [Referrer](#referrer)
- [ReferrerURL](#referrerurl)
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
- [ShoppingCartId](#shoppingcartid)
- [TargetEngagementActorId](#targetengagementactorid)
- [TaskId](#taskid)
- [TotalAmount](#totalamount)
- [UIComponentId](#uicomponentid)
- [UserAgentText](#useragenttext)
- [UtmCampaignName](#utmcampaignname)
- [UtmContentDescription](#utmcontentdescription)
- [UtmId](#utmid)
- [UtmMediumName](#utmmediumname)
- [UtmSourceName](#utmsourcename)
- [UtmSourcePlatformName](#utmsourceplatformname)
- [UtmTermDescription](#utmtermdescription)
- [VisitEndTm](#visitendtm)
- [VisitStartTm](#visitstarttm)
- [WebCookieId](#webcookieid)
- [WebpageType](#webpagetype)
- [WebSession](#websession)
- [WebSessionId](#websessionid)
- [WebsiteCatalogCategoryId](#websitecatalogcategoryid)
- [WebsiteCatalogObjectId](#websitecatalogobjectid)
- [WebsiteCatalogObjectType](#websitecatalogobjecttype)
- [WebsiteId](#websiteid)
- [WebsitePublicationId](#websitepublicationid)
- [WorkflowId](#workflowid)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ActionCadenceStepId

- **Field API Name:** `ssot__ActionCadenceStepId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### AnchorLinkId

- **Field API Name:** `ssot__AnchorLinkId__c`
- **Data Type:** TEXT
- **Description:** The Id attribute of an anchor element on the screen.

### AnchorLinkLabelText

- **Field API Name:** `ssot__AnchorLinkLabelText__c`
- **Data Type:** TEXT
- **Description:** Text inside an anchor element on the screen.

### AnchorLinkRelText

- **Field API Name:** `ssot__AnchorLinkRelText__c`
- **Data Type:** TEXT
- **Description:** The relationship attribute of an anchor element as space-separated link types.

### AnchorLinkTargetText

- **Field API Name:** `ssot__AnchorLinkTargetText__c`
- **Data Type:** TEXT
- **Description:** Target attribute of an anchor element on the screen.

### AnchorReferrerPolicyText

- **Field API Name:** `ssot__AnchorReferrerPolicyText__c`
- **Data Type:** TEXT
- **Description:** The Referrer Policy attribute of an anchor element.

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

### ConversationId

- **Field API Name:** `ConversationId__c`
- **Data Type:** TEXT
- **Description:** The associated conversation for this website engagement.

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

### DeviceOSName

- **Field API Name:** `ssot__DeviceOSName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device osname.

### DevicePostalCode

- **Field API Name:** `ssot__DevicePostalCode__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device postal code.

### DeviceTypeTxt

- **Field API Name:** `ssot__DeviceTypeTxt__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the device type txt.

### DeviceVendorName

- **Field API Name:** `ssot__DeviceVendorName__c`
- **Data Type:** TEXT
- **Description:** Name of the maker of the device used in the engagement.

### DisplayButtonId

- **Field API Name:** `ssot__DisplayButtonId__c`
- **Data Type:** TEXT
- **Description:** Id attribute of a button on the screen.

### DisplayButtonLabelText

- **Field API Name:** `ssot__DisplayButtonLabelText__c`
- **Data Type:** TEXT
- **Description:** Text displayed inside a display button label.

### DisplayButtonTypeName

- **Field API Name:** `ssot__DisplayButtonTypeName__c`
- **Data Type:** TEXT
- **Description:** Target attribute of a button on the screen.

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

### EngagementTimeMilliseconds

- **Field API Name:** `ssot__EngagementTimeMilliseconds__c`
- **Data Type:** DOUBLE
- **Description:** How long the user engaged with the website.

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
- **Description:** The result of the user's Action (browse, open, click), typically :Success or Failure.

### ExternalRecordId

- **Field API Name:** `ssot__ExternalRecordId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ExternalSourceId

- **Field API Name:** `ssot__ExternalSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### FileExtensionText

- **Field API Name:** `ssot__FileExtensionText__c`
- **Data Type:** TEXT
- **Description:** Standard suffixes for files for file types such as video, text and executables.

### FileName

- **Field API Name:** `ssot__FileName__c`
- **Data Type:** TEXT
- **Description:** Name of a file linked to the website.

### FormDestinationURL

- **Field API Name:** `ssot__FormDestinationURL__c`
- **Data Type:** TEXT
- **Description:** where the form is sent or integrated.

### FormId

- **Field API Name:** `ssot__FormId__c`
- **Data Type:** TEXT
- **Description:** Unique identifier for the web form.

### FormName

- **Field API Name:** `ssot__FormName__c`
- **Data Type:** TEXT
- **Description:** Name of the web form.

### FormSubmitText

- **Field API Name:** `ssot__FormSubmitText__c`
- **Data Type:** TEXT
- **Description:** the contents of a form field that was submitted.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this WebsiteEngagement record. Maximum size is 36 characters.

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

### IsOutbound

- **Field API Name:** `ssot__IsOutbound__c`
- **Data Type:** BOOLEAN
- **Description:** True if the user action leads clicks a link that leads away from the site.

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

### ItemListId

- **Field API Name:** `ssot__ItemListId__c`
- **Data Type:** TEXT
- **Description:** Identifies a list to which the website item belongs. Items within a Website Engagement can belong to different lists.

### ItemListName

- **Field API Name:** `ssot__ItemListName__c`
- **Data Type:** TEXT
- **Description:** Names a list to which the website items belong.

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

### KQ_ConversationId

- **Field API Name:** `KQ_ConversationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ConversationId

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

### KQ_OfferId

- **Field API Name:** `KQ_OfferId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OfferId

### KQ_OfferTreatmentId

- **Field API Name:** `KQ_OfferTreatmentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for OfferTreatmentId

### KQ_ParentWebsitePublicationId

- **Field API Name:** `KQ_ParentWebsitePublicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ParentWebsitePublicationId

### KQ_PersonalizationContentId

- **Field API Name:** `KQ_PersonalizationContentId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PersonalizationContentId

### KQ_PromotionId

- **Field API Name:** `KQ_PromotionId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for PromotionId

### KQ_SalesOrderId

- **Field API Name:** `KQ_SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderId

### KQ_UtmId

- **Field API Name:** `KQ_UtmId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for UtmId

### KQ_WebsitePublicationId

- **Field API Name:** `KQ_WebsitePublicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for WebsitePublicationId

### LastModifiedDate

- **Field API Name:** `ssot__LastModifiedDate__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the last modification to this record.

### LeadlId

- **Field API Name:** `ssot__LeadlId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### LinkClassesText

- **Field API Name:** `ssot__LinkClassesText__c`
- **Data Type:** TEXT
- **Description:** Name of an HTML class for an outgoing link or download.

### LinkDomainName

- **Field API Name:** `ssot__LinkDomainName__c`
- **Data Type:** TEXT
- **Description:** The destination domain of an outbound link or file download.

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

### OfferId

- **Field API Name:** `ssot__OfferId__c`
- **Data Type:** TEXT
- **Description:** The associated offer recommended by personalization engine.

### OfferTreatmentId

- **Field API Name:** `ssot__OfferTreatmentId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### OSModelName

- **Field API Name:** `ssot__OSModelName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the osmodel name.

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
- **Description:** URL of the web page that was visited.

### ParentWebsitePublicationId

- **Field API Name:** `ssot__ParentWebsitePublicationId__c`
- **Data Type:** TEXT
- **Description:** A reference to the parent of the website asset that the engagement took place on.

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

### PromotionId

- **Field API Name:** `ssot__PromotionId__c`
- **Data Type:** TEXT
- **Description:** The associated promotion recommended by personalization engine.

### Referrer

- **Field API Name:** `ssot__Referrer__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the referrer.

### ReferrerURL

- **Field API Name:** `ssot__ReferrerURL__c`
- **Data Type:** TEXT
- **Description:** URL of the referrer website.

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

### TotalAmount

- **Field API Name:** `ssot__TotalAmount__c`
- **Data Type:** DOUBLE
- **Description:** The sum of all price amounts on related Website Item Engagement records. Website Engagement can be used for eCommerce data that may alternatively use ShoppingCartEngagement.

### UIComponentId

- **Field API Name:** `ssot__UIComponentId__c`
- **Data Type:** TEXT
- **Description:** A GUID that uniqley identifies a UI component on the page the user viewed.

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

### VisitEndTm

- **Field API Name:** `ssot__VisitEndTm__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the visit end tm.

### VisitStartTm

- **Field API Name:** `ssot__VisitStartTm__c`
- **Data Type:** DATETIME
- **Description:** The date and time of the visit start tm.

### WebCookieId

- **Field API Name:** `ssot__WebCookieId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### WebpageType

- **Field API Name:** `ssot__WebpageType__c`
- **Data Type:** TEXT
- **Description:** Types of web pages useful for engagement tracking such as home, product detail, and registration.

### WebSession

- **Field API Name:** `ssot__WebSession__c`
- **Data Type:** TEXT
- **Description:** Identifier for the web session associated with the engagement.

### WebSessionId

- **Field API Name:** `ssot__WebSessionId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### WebsiteCatalogCategoryId

- **Field API Name:** `ssot__WebsiteCatalogCategoryId__c`
- **Data Type:** TEXT
- **Description:** Values of category are variable depending on the business purpose of the website. For eCommerce, CatalogCategory values would relate to products (Jeans, shoes). If healthcare, then examples are: diagnosis, treatment.

### WebsiteCatalogObjectId

- **Field API Name:** `ssot__WebsiteCatalogObjectId__c`
- **Data Type:** TEXT
- **Description:** The unique Id of an object which is displayed to a user on a Website, for example an Article, Product or Blogpost.

### WebsiteCatalogObjectType

- **Field API Name:** `ssot__WebsiteCatalogObjectType__c`
- **Data Type:** TEXT
- **Description:** Used to categorize the types of catalog objects that may exist on a digital property, such as Product, Knowledge and general Content.

### WebsiteId

- **Field API Name:** `ssot__WebsiteId__c`
- **Data Type:** TEXT
- **Description:** A site that's  hosted on the internet.

### WebsitePublicationId

- **Field API Name:** `ssot__WebsitePublicationId__c`
- **Data Type:** TEXT
- **Description:** A process that creates a landing page or a web form, enabling links in emails and SMS messages that publicizes it.

### WorkflowId

- **Field API Name:** `ssot__WorkflowId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
