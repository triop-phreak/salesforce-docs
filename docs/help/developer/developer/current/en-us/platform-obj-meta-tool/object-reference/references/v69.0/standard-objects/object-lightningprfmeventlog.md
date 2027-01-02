---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1159bfefda1629c2c81e651c369e4dd26717c6406cb1a6c80b55e5c284ddf19f
title: LightningPrfmEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-lightningprfmeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-lightningprfmeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8c7cc5ca55b5fd143f06fcc467e7ed17b6c32616f3cc76ccb2c9147baeac2875
products:
  - Salesforce Platform
---
# LightningPrfmEventLog

Lightning Performance events track trends in Lightning Experience and Salesforce mobile app performance.

## Version

Introduced in API version 65.0.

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
- **Description:** The name of the browser that the user accessed.

### BrowserVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The version of the browser that the user accessed in `major.minor version` format. Some browsers don’t provide a minor version.

### ClientGeolocation

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The geolocation of the client in the form of `<Country>/<State|Province>`.

### ClientIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The API client ID.

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.

For example: `96.43.144.26`.

### ConnectionType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of connection.

### DeviceIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier used to identify a device when tracking events. `DEVICE_ID` is a generated value that’s created when the mobile app is initially run after installation.

### DeviceModel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the device model.

### DevicePlatform

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of application experience in `name:experience:form` format.

### DeviceSessionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier of the user’s session based on page load time. When the user reloads a page, a new session is started.

### Duration

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The duration in milliseconds since the page start time.

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.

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
- **Description:** The operating system name, derived from `USER_AGENT`.

### OperatingSystemVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The operating system version, derived from `USER_AGENT`.

### PageStartTime

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The time when the page was initially loaded, measured in milliseconds.

### PageUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Relative URL of the top-level Lightning Experience or Salesforce mobile app page that the user opened. The page can contain one or more Lightning components.

### PreviousPageUrl

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The relative URL of the previous Lightning Experience or Salesforce mobile app page that the user opened.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### SdkAppVersion

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Mobile SDK application version.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The hash of the session ID to allow tracking of all events in a session.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

### UiEventIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Id of the Lightning event type.

### UiEventSource

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The source of the performance event.

### UiEventTimestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp of when event occurred.

### UiEventType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of performance event.

### UserAgent

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The client user agent string.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API.

For example: `00530000009M943`

### UserType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The category of user license of the user accessing Salesforce services through the UI or API.

