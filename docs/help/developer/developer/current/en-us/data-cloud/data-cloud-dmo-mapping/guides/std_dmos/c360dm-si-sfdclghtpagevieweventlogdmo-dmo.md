---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 185af96ff23b208c4d7d5bd78f3609a3d97c5cf6acc9eeea7717dc1499a4ee83
title: Sfdc Lght Page View Event Log DMO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-dmo-mapping/guides/std_dmos/c360dm-si-sfdclghtpagevieweventlogdmo-dmo.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-sfdclghtpagevieweventlogdmo-dmo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 99a0f7769a9b88a1573e313c4d2e822834217fe945af243fd783ea019aff74c3
products:
  - Data 360
---
# Sfdc Lght Page View Event Log DMO

Lightning Page View Event Log Data Model Object

**note:** This is a standard data model object (DMO), which is created in your org only after you map it. Until it's mapped, this DMO is visible on the data mapping screen but doesn't appear in the Data Model list or record view in the Data 360 app. This is expected behavior. To use this DMO, search for it on the data mapping screen and complete the mapping. After it's mapped, the DMO and its fields appear in the Data Model list.

## Object Properties

**Object API Name:** `SfdcLghtPageViewEventLog_std__dlm`  
**Category:** Unassigned  
**Availability:** Available in 262 and later versions  
**Primary Key Field:** RequestIdentifier  

## Fields

- [AppName](#appname)
- [BrowserName](#browsername)
- [BrowserVersion](#browserversion)
- [cdp_sys_record_currency](#cdp_sys_record_currency)
- [ClientGeolocation](#clientgeolocation)
- [ClientIdentifier](#clientidentifier)
- [ClientIp](#clientip)
- [ConnectionType](#connectiontype)
- [DataSourceId](#datasourceid)
- [DataSourceObjectId](#datasourceobjectid)
- [DeviceIdentifier](#deviceidentifier)
- [DeviceModel](#devicemodel)
- [DevicePlatform](#deviceplatform)
- [DeviceSessionIdentifier](#devicesessionidentifier)
- [DoesEffectivePageTimeDeviate](#doeseffectivepagetimedeviate)
- [Duration](#duration)
- [EffectivePageTime](#effectivepagetime)
- [EffectivePageTimeErrorType](#effectivepagetimeerrortype)
- [EffectivePageTimeReason](#effectivepagetimereason)
- [GrandparentUiElement](#grandparentuielement)
- [InternalOrganizationId](#internalorganizationid)
- [KQ_RequestIdentifier](#kq_requestidentifier)
- [LoginKey](#loginkey)
- [MobileSdkAppType](#mobilesdkapptype)
- [MobileSdkVersion](#mobilesdkversion)
- [OperatingSystemName](#operatingsystemname)
- [OperatingSystemVersion](#operatingsystemversion)
- [PageAppName](#pageappname)
- [PageContext](#pagecontext)
- [PageObjectIdentifier](#pageobjectidentifier)
- [PageObjectType](#pageobjecttype)
- [PageStartTime](#pagestarttime)
- [PageUrl](#pageurl)
- [ParentUiElement](#parentuielement)
- [PreviousPageAppName](#previouspageappname)
- [PreviousPageContext](#previouspagecontext)
- [PreviousPageObjectIdentifier](#previouspageobjectidentifier)
- [PreviousPageObjectType](#previouspageobjecttype)
- [PreviousPageUrl](#previouspageurl)
- [RequestIdentifier](#requestidentifier)
- [SdkAppVersion](#sdkappversion)
- [SessionKey](#sessionkey)
- [TargetUiElement](#targetuielement)
- [Timestamp](#timestamp)
- [UiEventSequenceNumber](#uieventsequencenumber)
- [UiEventTimestamp](#uieventtimestamp)
- [UserAgent](#useragent)
- [UserIdentifier](#useridentifier)
- [UserType](#usertype)

### AppName

- **Field API Name:** `AppName__c`
- **Data Type:** TEXT
- **Description:** In the context of which app this logline has executed

### BrowserName

- **Field API Name:** `BrowserName__c`
- **Data Type:** TEXT
- **Description:** Browser family - Chrome, IE, Safari, Gecko etc.

### BrowserVersion

- **Field API Name:** `BrowserVersion__c`
- **Data Type:** TEXT
- **Description:** Browser major.minor version. Some browsers may not provide a minor version

### cdp_sys_record_currency

- **Field API Name:** `cdp_sys_record_currency__c`
- **Data Type:** TEXT
- **Description:** System-generated metadata field that stores a 3-letter ISO currency code.

### ClientGeolocation

- **Field API Name:** `ClientGeolocation__c`
- **Data Type:** TEXT
- **Description:** Client GEO Location in format Country/State

### ClientIdentifier

- **Field API Name:** `ClientIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique ID for the client.

### ClientIp

- **Field API Name:** `ClientIp__c`
- **Data Type:** TEXT
- **Description:** IP address of the client employing salesforce.com services

### ConnectionType

- **Field API Name:** `ConnectionType__c`
- **Data Type:** TEXT
- **Description:** WIFI, EGGE, LTE, EDVO, HSDPA etc.

### DataSourceId

- **Field API Name:** `DataSourceId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DataSourceObjectId

- **Field API Name:** `DataSourceObjectId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### DeviceIdentifier

- **Field API Name:** `DeviceIdentifier__c`
- **Data Type:** TEXT
- **Description:** Unique device identifier (SHA256 hash)

### DeviceModel

- **Field API Name:** `DeviceModel__c`
- **Data Type:** TEXT
- **Description:** Device model name - iPad, iPhone etc.

### DevicePlatform

- **Field API Name:** `DevicePlatform__c`
- **Data Type:** TEXT
- **Description:** Type of application experience like SFX,S1, Custom

### DeviceSessionIdentifier

- **Field API Name:** `DeviceSessionIdentifier__c`
- **Data Type:** TEXT
- **Description:** The unique ID for the device session.

### DoesEffectivePageTimeDeviate

- **Field API Name:** `DoesEffectivePageTimeDeviate__c`
- **Data Type:** BOOLEAN
- **Description:** Indicates whether the EffectivePageTime value deviates from the expected value.

### Duration

- **Field API Name:** `Duration__c`
- **Data Type:** DOUBLE
- **Description:** The time in milliseconds it took for the page to load.

### EffectivePageTime

- **Field API Name:** `EffectivePageTime__c`
- **Data Type:** DOUBLE
- **Description:** The amount of time in milliseconds it took for a page to become usable by a user.

### EffectivePageTimeErrorType

- **Field API Name:** `EffectivePageTimeErrorType__c`
- **Data Type:** TEXT
- **Description:** The type of error that occurred when calculating the EffectivePageTime value.

### EffectivePageTimeReason

- **Field API Name:** `EffectivePageTimeReason__c`
- **Data Type:** TEXT
- **Description:** The reason why the EffectivePageTime value deviates from the expected value.

### GrandparentUiElement

- **Field API Name:** `GrandparentUiElement__c`
- **Data Type:** TEXT
- **Description:** The grandparent element of the target UI element.

### InternalOrganizationId

- **Field API Name:** `InternalOrganizationId__c`
- **Data Type:** TEXT
- **Description:** A unique, system-generated identifier for this record.

### KQ_RequestIdentifier

- **Field API Name:** `KQ_RequestIdentifier__c`
- **Data Type:** TEXT
- **Description:** Key Qualifier system field for RequestIdentifier

### LoginKey

- **Field API Name:** `LoginKey__c`
- **Data Type:** TEXT
- **Description:** The hash of the login id to allow tracking of all events from user login to logout.

### MobileSdkAppType

- **Field API Name:** `MobileSdkAppType__c`
- **Data Type:** TEXT
- **Description:** Mobile application type [native, hybrid]

### MobileSdkVersion

- **Field API Name:** `MobileSdkVersion__c`
- **Data Type:** TEXT
- **Description:** Mobile SDK version number

### OperatingSystemName

- **Field API Name:** `OperatingSystemName__c`
- **Data Type:** TEXT
- **Description:** OS family name - Android, Mac, Windows, iOS etc. Derived from userAgent

### OperatingSystemVersion

- **Field API Name:** `OperatingSystemVersion__c`
- **Data Type:** TEXT
- **Description:** OS version number. Derived from userAgent

### PageAppName

- **Field API Name:** `PageAppName__c`
- **Data Type:** TEXT
- **Description:** The name of the app associated with the page.

### PageContext

- **Field API Name:** `PageContext__c`
- **Data Type:** TEXT
- **Description:** The context of the page.

### PageObjectIdentifier

- **Field API Name:** `PageObjectIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the object associated with the page.

### PageObjectType

- **Field API Name:** `PageObjectType__c`
- **Data Type:** TEXT
- **Description:** The type of object associated with the page.

### PageStartTime

- **Field API Name:** `PageStartTime__c`
- **Data Type:** DATETIME
- **Description:** The time when the page began to load.

### PageUrl

- **Field API Name:** `PageUrl__c`
- **Data Type:** TEXT
- **Description:** Relative URL of the top-level Lightning Experience or Salesforce mobile app page that the user opened. The page can contain one or more Lightning components. Multiple record IDs can be associated with PageUrl

### ParentUiElement

- **Field API Name:** `ParentUiElement__c`
- **Data Type:** TEXT
- **Description:** The parent element of the target UI element.

### PreviousPageAppName

- **Field API Name:** `PreviousPageAppName__c`
- **Data Type:** TEXT
- **Description:** The name of the app associated with the previous page.

### PreviousPageContext

- **Field API Name:** `PreviousPageContext__c`
- **Data Type:** TEXT
- **Description:** The context of the previous page.

### PreviousPageObjectIdentifier

- **Field API Name:** `PreviousPageObjectIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the object associated with the previous page.

### PreviousPageObjectType

- **Field API Name:** `PreviousPageObjectType__c`
- **Data Type:** TEXT
- **Description:** The type of object associated with the previous page.

### PreviousPageUrl

- **Field API Name:** `PreviousPageUrl__c`
- **Data Type:** TEXT
- **Description:** The relative URL of the previous Lightning Experience or Salesforce mobile app page that the user opened

### RequestIdentifier

- **Field API Name:** `RequestIdentifier__c`
- **Data Type:** TEXT
- **Description:** Globally unique id for a given request

### SdkAppVersion

- **Field API Name:** `SdkAppVersion__c`
- **Data Type:** TEXT
- **Description:** Mobile SDK application version - application version

### SessionKey

- **Field API Name:** `SessionKey__c`
- **Data Type:** TEXT
- **Description:** The hash of the session id to allow tracking of all events in a session

### TargetUiElement

- **Field API Name:** `TargetUiElement__c`
- **Data Type:** TEXT
- **Description:** The UI element that was the target of the event.

### Timestamp

- **Field API Name:** `Timestamp__c`
- **Data Type:** DATETIME
- **Description:** Timestamp at which the log event was generated.

### UiEventSequenceNumber

- **Field API Name:** `UiEventSequenceNumber__c`
- **Data Type:** DOUBLE
- **Description:** The sequence number for the UI event.

### UiEventTimestamp

- **Field API Name:** `UiEventTimestamp__c`
- **Data Type:** DATETIME
- **Description:** The time when the UI event occurred.

### UserAgent

- **Field API Name:** `UserAgent__c`
- **Data Type:** TEXT
- **Description:** The client user agent string

### UserIdentifier

- **Field API Name:** `UserIdentifier__c`
- **Data Type:** TEXT
- **Description:** The ID of the user who's using Salesforce services through the UI or the API.

### UserType

- **Field API Name:** `UserType__c`
- **Data Type:** TEXT
- **Description:** User type
