---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a42baa5f3a00c328b4f87a5c1dbf1325a8cffb64ee05923f2440d75ee48cd010
title: Device Application Engagement DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-deviceapplicationengagementdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationengagementdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 507a2dbb2101b3225c67b8c4651ab319baf4468a8f90fbdb28cada8a52bb2ad5
products:
  - Data 360
---
# Device Application Engagement DMO

Data captured from various data sources about a Device Application engagement

## Object Properties

**Object API Name:** `ssot__DeviceApplicationEngagement__dlm`  
**Category:** Unassigned  
**Availability:** Available in 254 and later versions  
**Primary Key Field:** Id  

## Relationships

- **EngagementPublicationId** has a FOREIGNKEY relationship with the [SMS Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smspublicationdmo-dmo.md) `Id` field.
- **EngagementPublicationId** has a FOREIGNKEY relationship with the [Email Publication DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailpublicationdmo-dmo.md) `Id` field.
- **EngagementChannelTypeId** has a FOREIGNKEY relationship with the [Engagement Channel Type DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-engagementchanneltypedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [SMS Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-smstemplatedmo-dmo.md) `Id` field.
- **SoftwareApplicationId** has a FOREIGNKEY relationship with the [Software Application DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-softwareapplicationdmo-dmo.md) `Id` field.
- **SalesOrderId** has a FOREIGNKEY relationship with the [Sales Order DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-salesorderdmo-dmo.md) `Id` field.
- **MarketSegmentId** has a FOREIGNKEY relationship with the [Market Segment DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketsegmentdmo-dmo.md) `Id` field.
- **MarketJourneyActivityId** has a FOREIGNKEY relationship with the [Market Journey Activity DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-marketjourneyactivitydmo-dmo.md) `Id` field.
- **LeadlId** has a FOREIGNKEY relationship with the [Lead DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-leaddmo-dmo.md) `Id` field.
- **IndividualId** has a FOREIGNKEY relationship with the [Individual DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-individualdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Social DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointsocialdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Phone DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointphonedmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Email DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointemaildmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point App DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointappdmo-dmo.md) `Id` field.
- **ContactPointId** has a FOREIGNKEY relationship with the [Contact Point Address DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-contactpointaddressdmo-dmo.md) `Id` field.
- **CaseId** has a FOREIGNKEY relationship with the [Case DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-casedmo-dmo.md) `Id` field.
- **AccountContactId** has a FOREIGNKEY relationship with the [Account Contact DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-accountcontactdmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Email Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-emailtemplatedmo-dmo.md) `Id` field.
- **EngagementAssetId** has a FOREIGNKEY relationship with the [Device Application Template DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationtemplatedmo-dmo.md) `Id` field.
- **DeviceId** has a FOREIGNKEY relationship with the [Device DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-devicedmo-dmo.md) `Id` field.
- **ScreenName** has a FOREIGNKEY relationship with the [Device Application Engagement DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-deviceapplicationengagementdmo-dmo.md) `Id` field.
- **BulkMessageId** has a FOREIGNKEY relationship with the [Bulk Message DMO](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-bulkmessagedmo-dmo.md) `Id` field.


## Fields

- [AccountContactId](#accountcontactid)
- [ActionCadenceStepId](#actioncadencestepid)
- [BulkMessageId](#bulkmessageid)
- [CaseId](#caseid)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClickedObjectId](#clickedobjectid)
- [ClickedObjectText](#clickedobjecttext)
- [ClickedObjectType](#clickedobjecttype)
- [ContactPointId](#contactpointid)
- [ContentImpressionRegion](#contentimpressionregion)
- [CreatedDate](#createddate)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceAppEventTypeId](#deviceappeventtypeid)
- [DeviceCountryId](#devicecountryid)
- [DeviceId](#deviceid)
- [DeviceIPAddress](#deviceipaddress)
- [DeviceLatitude](#devicelatitude)
- [DeviceLocaleId](#devicelocaleid)
- [DeviceLongitude](#devicelongitude)
- [DeviceModelName](#devicemodelname)
- [DevicePostalCode](#devicepostalcode)
- [EngagementActionReasonText](#engagementactionreasontext)
- [EngagementAssetId](#engagementassetid)
- [EngagementChannelActionId](#engagementchannelactionid)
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
- [GeofenceName](#geofencename)
- [Id](#id)
- [IndividualId](#individualid)
- [InternalEngagementActorId](#internalengagementactorid)
- [InternalOrganizationId](#internalorganizationid)
- [IsTestSend](#istestsend)
- [KQ_AccountContactId](#kq_accountcontactid)
- [KQ_BulkMessageId](#kq_bulkmessageid)
- [KQ_CaseId](#kq_caseid)
- [KQ_ContactPointId](#kq_contactpointid)
- [KQ_DeviceId](#kq_deviceid)
- [KQ_EngagementAssetId](#kq_engagementassetid)
- [KQ_EngagementChannelTypeId](#kq_engagementchanneltypeid)
- [KQ_EngagementPublicationId](#kq_engagementpublicationid)
- [KQ_Id](#kq_id)
- [KQ_IndividualId](#kq_individualid)
- [KQ_LeadlId](#kq_leadlid)
- [KQ_MarketJourneyActivityId](#kq_marketjourneyactivityid)
- [KQ_MarketSegmentId](#kq_marketsegmentid)
- [KQ_SalesOrderId](#kq_salesorderid)
- [KQ_ScreenName](#kq_screenname)
- [KQ_SoftwareApplicationId](#kq_softwareapplicationid)
- [LastModifiedDate](#lastmodifieddate)
- [LeadlId](#leadlid)
- [LinkURL](#linkurl)
- [MarketAudienceId](#marketaudienceid)
- [MarketingEmailListId](#marketingemaillistid)
- [MarketJourneyActivityId](#marketjourneyactivityid)
- [MarketSegmentId](#marketsegmentid)
- [MessageRecipientSendStatus](#messagerecipientsendstatus)
- [MobileAppVersionNumber](#mobileappversionnumber)
- [Name](#name)
- [OSName](#osname)
- [OSVersionNumber](#osversionnumber)
- [RecipientMessageId](#recipientmessageid)
- [Referrer](#referrer)
- [ReferrerURL](#referrerurl)
- [SalesOrderId](#salesorderid)
- [ScreenName](#screenname)
- [SdkVersionNbr](#sdkversionnbr)
- [SentDateTm](#sentdatetm)
- [SessionId](#sessionid)
- [ShoppingCartId](#shoppingcartid)
- [SoftwareApplicationId](#softwareapplicationid)
- [SoftwareApplicationName](#softwareapplicationname)
- [TargetEngagementActorId](#targetengagementactorid)
- [TaskId](#taskid)
- [TimeInAppSecondsCt](#timeinappsecondsct)
- [WebCookieId](#webcookieid)
- [WorkflowId](#workflowid)

### AccountContactId

- **Field API Name:** `ssot__AccountContactId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ActionCadenceStepId

- **Field API Name:** `ssot__ActionCadenceStepId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### BulkMessageId

- **Field API Name:** `ssot__BulkMessageId__c`
- **Data Type:** TEXT
- **Description:** A process that sends SMS or OTT messages to a set of recipients.

### CaseId

- **Field API Name:** `ssot__CaseId__c`
- **Data Type:** TEXT
- **Description:** The unique identifier for the related Case record.

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClickedObjectId

- **Field API Name:** `ssot__ClickedObjectId__c`
- **Data Type:** TEXT
- **Description:** The id of the push notification object that was clicked by the user.Example: button_id, image_id,

### ClickedObjectText

- **Field API Name:** `ssot__ClickedObjectText__c`
- **Data Type:** TEXT
- **Description:** The text of the push notification object that was clicked by the user.Example: Sign Up, New Offers,

### ClickedObjectType

- **Field API Name:** `ssot__ClickedObjectType__c`
- **Data Type:** TEXT
- **Description:** The type of the push notification object that was clicked by the user. Example: Image, Button,

### ContactPointId

- **Field API Name:** `ssot__ContactPointId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ContentImpressionRegion

- **Field API Name:** `ContentImpressionRegion__c`
- **Data Type:** TEXT
- **Description:** Name of the impression region associated with the engagement. Emitted by the ContentImpressionRegion Handlebars helper at content authoring time and attached to each click event. Free-form string set by the content author.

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

### DeviceAppEventTypeId

- **Field API Name:** `ssot__DeviceAppEventTypeId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceCountryId

- **Field API Name:** `ssot__DeviceCountryId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceId

- **Field API Name:** `ssot__DeviceId__c`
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
- **Description:** A geographic or political region that shares the same language and customs. Users of a software app often set their locale. Examples are en-US or fr-CH which are locales for english US or french Switzerland respectively.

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

### EngagementActionReasonText

- **Field API Name:** `ssot__EngagementActionReasonText__c`
- **Data Type:** TEXT
- **Description:** Text describing the reason for the engagement action taken.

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

### GeofenceName

- **Field API Name:** `ssot__GeofenceName__c`
- **Data Type:** TEXT
- **Description:** Name of the geofence that triggered the message. A geofence is a geographic or virtual boundary, defined by GPS or RFID technology, that enables software to trigger a message when a mobile device enters or leaves a particular area.

### Id

- **Field API Name:** `ssot__Id__c`
- **Data Type:** TEXT
- **Description:** Required. A unique, system-generated identifier for this DeviceApplicationEngagement record. Maximum size is 36 characters.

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

### IsTestSend

- **Field API Name:** `ssot__IsTestSend__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the is test send.

### KQ_AccountContactId

- **Field API Name:** `KQ_AccountContactId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for AccountContactId

### KQ_BulkMessageId

- **Field API Name:** `KQ_BulkMessageId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for BulkMessageId

### KQ_CaseId

- **Field API Name:** `KQ_CaseId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for CaseId

### KQ_ContactPointId

- **Field API Name:** `KQ_ContactPointId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ContactPointId

### KQ_DeviceId

- **Field API Name:** `KQ_DeviceId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for DeviceId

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

### KQ_SalesOrderId

- **Field API Name:** `KQ_SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SalesOrderId

### KQ_ScreenName

- **Field API Name:** `KQ_ScreenName__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for ScreenName

### KQ_SoftwareApplicationId

- **Field API Name:** `KQ_SoftwareApplicationId__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for SoftwareApplicationId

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

### MessageRecipientSendStatus

- **Field API Name:** `ssot__MessageRecipientSendStatus__c`
- **Data Type:** TEXT
- **Description:** The sub-status field for push send events. For example, Push Sent, Push Not Sent.

### MobileAppVersionNumber

- **Field API Name:** `ssot__MobileAppVersionNumber__c`
- **Data Type:** TEXT
- **Description:** Mobile app version number. Example value: 6.3.34.

### Name

- **Field API Name:** `ssot__Name__c`
- **Data Type:** TEXT
- **Description:** The primary name or label for this record.

### OSName

- **Field API Name:** `ssot__OSName__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the osname.

### OSVersionNumber

- **Field API Name:** `ssot__OSVersionNumber__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the osversion number.

### RecipientMessageId

- **Field API Name:** `ssot__RecipientMessageId__c`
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

### SalesOrderId

- **Field API Name:** `ssot__SalesOrderId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### ScreenName

- **Field API Name:** `ssot__ScreenName__c`
- **Data Type:** TEXT
- **Description:** the page, screen or form within the softare application that the user accessed when the engagement record as generated.

### SdkVersionNbr

- **Field API Name:** `ssot__SdkVersionNbr__c`
- **Data Type:** TEXT
- **Description:** Alphanumeric string representing the sdk version nbr.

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

### SoftwareApplicationId

- **Field API Name:** `ssot__SoftwareApplicationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### SoftwareApplicationName

- **Field API Name:** `ssot__SoftwareApplicationName__c`
- **Data Type:** TEXT
- **Description:** Name or description of the Software Application installed on the Device, which displays messages to users.

### TargetEngagementActorId

- **Field API Name:** `ssot__TargetEngagementActorId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TaskId

- **Field API Name:** `ssot__TaskId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### TimeInAppSecondsCt

- **Field API Name:** `ssot__TimeInAppSecondsCt__c`
- **Data Type:** DOUBLE
- **Description:** Numeric value representing the time in app seconds ct. Do not include currency symbols or commas.

### WebCookieId

- **Field API Name:** `ssot__WebCookieId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### WorkflowId

- **Field API Name:** `ssot__WorkflowId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.
