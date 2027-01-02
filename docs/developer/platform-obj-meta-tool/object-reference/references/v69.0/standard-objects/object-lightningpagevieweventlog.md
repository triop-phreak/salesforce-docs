---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fdb646692e69a2a8eba8fde2f114a3909ebf0bb4b3f8484edc906b1bac8f511e
title: LightningPageViewEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-lightningpagevieweventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lightningpagevieweventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd549350b918777c2ef29e2348784748ec1818d9f0a97ea6e2f9825c7c2d0ab9
products:
  - Salesforce Platform
---
# LightningPageViewEventLog

Lightning Page View event logs represent information about the page on which the event occurred in Lightning Experience and the Salesforce mobile app. A Lightning Page View event log tracks the page a user visited, how long the user spent on the page, and the load time for the page.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

**note:** Event Monitoring logs are a source of truth but are not durable. Data loss can occur during Salesforce site switches, instance refreshes, or unplanned outages. For more information, see [ Using Event Monitoring](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Version

Introduced in API version 61.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### AppName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the application that the user accessed.

### BrowserName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the browser that the user accessed. For example: Chrome, IE, Safari, Gecko.

### BrowserVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version of the browser that the user accessed in `major.minor version` format. Some browsers don’t provide a minor version.

### ClientGeolocation

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The geolocation of the client in the form of <Country>/<State|Province>. For example: `United States/California`.

### ClientIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API client ID.

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** IP address of the client employing salesforce.com services.

### ConnectionType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of connection.

Possible values are:

- `CDMA1x`
- `CDMA`
- `EDGE`
- `EVDO0`
- `EVDOA`
- `EVDOB`
- `GPRS`
- `HRPD`
- `HSDPA`
- `HSUPA`
- `LTE`
- `WIFI`

### DeviceIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier used to identify a device when tracking events. `DeviceIdentifier` is a generated value that’s created when the mobile app is initially run after installation.

### DeviceModel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the device model. For example: `iPad`, `iPhone`.

### DevicePlatform

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of application experience in `name:experience:form` format. Possible values are:

Name

- `APP_BUILDER`
- `CUSTOM`
- `S1`
- `SFX`

Experience

- `BROWSER`
- `HYBRID`

Form

- `DESKTOP`
- `PHONE`
- `TABLET`

### DeviceSessionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier of the user’s session based on page load time. When the user reloads a page, a new session is started. For example: `321a1ddfaf924803a075f1e69fc87bc06f53ccd0`.

### DoesEffectivePageTimeDeviate

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** When a deviation is detected, `DoesEffectivePageTimeDeviate` records `true`. The default value is `false`.

### Duration

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The duration in milliseconds since the page start time.

This field is being deprecated. Use `EffectivePageTime` instead.

### EffectivePageTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Indicates how many milliseconds it took for the page to load before a user could interact with the page’s functionality. Multiple factors can affect effective page time, such as network speed, hardware performance, or page complexity. If an effective page time greater than 60 seconds is detected, the value of this field is set to `null` or `0`.

### EffectivePageTimeErrorType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Indicates the origin of an error. This field is populated when EFFECTIVE_PAGE_TIME_DEVIATION_REASON contains the PAGE_HAS_ERROR value.

### EffectivePageTimeReason

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The reason for deviation in page loading time.

Examples of possible values include:

- `PageInDom`- The page was loaded from a cache
- `PageHasError`- An undefined page loading error occurred.

### GrandparentUiElement

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The grandparent scope of the page element where the event occurred.

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a user’s login session. It starts with a login event and ends with either a logout event or the user session expiring. For example: `GeJCsym5eyvtEK2I`.

### MobileSdkAppType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The mobile SDK application type.

### MobileSdkVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The mobile SDK application version number.

### OperatingSystemName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The operating system name, derived from `UserAgent`. For example: `Android`, `iOS`, `OSX`, `Windows`.

### OperatingSystemVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The operating system version, derived from `UserAgent`.

### PageAppName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The internal name of the application that the user accessed from the App Launcher. For example: `LightningSales`.

### PageContext

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the component hosting the main content of the page. For example: `clients:cardsContainer`.

### PageObjectIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique entity identifier of the event. For example: `0013000000I3zJAAAZ`.

### PageObjectType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The object type of the event. For example: `task`, `contacts`.

### PageStartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time when the page was initially loaded, measured in milliseconds. For example: `1471564788642`.

### PageUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Relative URL of the top-level Lightning Experience or Salesforce mobile app page that the user opened. The page can contain one or more Lightning components. Multiple record IDs can be associated with `PageUrl`. For example: `/sObject/0064100000JXITSAA5/view`.

### ParentUiElement

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The parent scope of the page element where the event occurred.

### PreviousPageAppName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The internal name of the previous application that the user accessed from the App Launcher. For example: `LightningSales`.

### PreviousPageContext

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The context of the previous page where the event occurred. For example: `clients:cardsContainer`.

### PreviousPageObjectIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique previous page object identifier of the event.

### PreviousPageObjectType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The previous page object type of the event. For example: `task`, `contacts`.

### PreviousPageUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The relative URL of the previous Lightning Experience or Salesforce mobile app page that the user opened. For example: `/sObject/006410000`.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `RequestIdentifier`. For example: `3nWgxWbDKWWDIk0FKfF5DV`.

### SdkAppVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The SDK application version number. For example: `5.0`.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all events in Lightning Experience within a session. When the user logs out and logs in again, a new session is started. For example: `cdd09305cb6babf34059e27f70e47f1b11dec868`.

### TargetUiElement

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The target page element where the event occurred. For example: `label bBody truncate`, `tabitem-link`.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, `2020-01-20T19:12:26.965Z`. Milliseconds are the most granular setting.

### UiEventSequenceNumber

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** An auto-incremented sequence number of the current event since the session started.

### UiEventTimestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** An auto-incremented sequence number of the current event since the session started.

### UserAgent

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The numeric code for the type of client used to make the request (for example, the browser, application, or API) as a string.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user accessing Salesforce services through the UI or API. For example: `00530000009M943`.

### UserType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The category of user license of the user accessing Salesforce services through the UI or API.

Possible values are:

- `A`: Automated Process
- `b`: High Volume Portal
- `C`: Customer Portal User
- `D`: External Who
- `F`: Self Service
- `G`: Guest
- `L`: Package License Manager
- `N`: Salesforce to Salesforce
- `n`: CSN Only
- `O`: Power Custom
- `o`: Custom
- `P`: Partner
- `p`: Customer Portal Manager
- `S`: Standard
- `X`: Salesforce Administrator

