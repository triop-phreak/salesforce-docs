---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7180490ff3f065e5c997280c1f17fa8ed4f44acecd76d1d801a4414b7d598001
title: Lightning Error Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-lightningerror.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-lightningerror.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79fee2de72e91385139f3ac7316b590673d478c5d811b57c16902c9f66901cbb
products:
  - Salesforce Platform
---

# Lightning Error Event Type

Lightning Error events represent errors that occurred during user interactions with Lightning Experience and the Salesforce mobile app. This event type is available in the [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md) object in API version 39.0 and later.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

**note:** Event Monitoring logs are a source of truth but are not durable. Data loss can occur during Salesforce site switches, instance refreshes, or unplanned outages. For more information, see [Using Event Monitoring](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### APP_NAME

- **Type**: String
- **Description**: The name of the application that the user accessed.

### BROWSER_NAME

- **Type**: String
- **Description**: The name of the browser that the user accessed.
- **Examples**: `Chrome`, `Safari`

### BROWSER_VERSION

- **Type**: String
- **Description**: The version of the browser that the user accessed in `major.minor version` format. Some browsers don’t provide a minor version.

### CLIENT_GEO

- **Type**: String
- **Description**: The geolocation of the client in the form of `<Country>/<State|Province>`.
- **Example**: `United States/California`

### CLIENT_ID

- **Type**: String
- **Description**: The API client ID.

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.
- **Example**: `96.43.144.26`

### COMPONENT_NAME

- **Type**: String
- **Description**: The internal name of the standard component that generated the error. The Salesforce developer assigned the name when the standard component was created.
- **Examples**: `SaveEdit`, `Lead.CCPM_sendSMS`, `ChangeOwnerOne`

### CONNECTION_TYPE

- **Type**: String
- **Description**: The type of connection.
- **Possible values**:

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

### DEVICE_ID

- **Type**: String
- **Description**: The unique identifier used to identify a device when tracking events. `DEVICE_ID` is a generated value that’s created when the mobile app is initially run after installation.

### DEVICE_MODEL

- **Type**: String
- **Description**: The name of the device model.
- **Examples**: `iPad`, `iPhone`

### DEVICE_PLATFORM

- **Type**: String
- **Description**: The type of application experience in `name:experience:form` format.
- **Possible values**:

  - `name` - `APP_BUILDER`, `CUSTOM`, `S1`, `SFX`
  - `experience` - `BROWSER`, `HYBRID`
  - `form` - `DESKTOP`, `PHONE`, `TABLET`

### DEVICE_SESSION_ID

- **Type**: Id
- **Description**: The unique identifier of the user’s session based on page load time. If the user reloads a page, it starts a new session.
- **Example**: `321a1ddfaf924803a075f1e69fc87bc06f53ccd0`

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `LightningError`.

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### MESSAGE

- **Type**: String
- **Description**: The error message generated.

### ORGANIZATION_ID

- **Type**: String
- **Description**: The 15-character ID of the org.
- **Example**: `00D000000000123`

### OS_NAME

- **Type**: String
- **Description**: The operating system name, derived from `USER_AGENT`.
- **Examples**: `Android`, `iOS`, `OSX`, `Windows`

### OS_VERSION

- **Type**: String
- **Description**: The operating system version, derived from `USER_AGENT`.

### PAGE_APP_NAME

- **Type**: String
- **Description**: The internal name of the application that the user accessed from the App Launcher.
- **Example**: `LightningSales`

### PAGE_CONTEXT

- **Type**: String
- **Description**: Context of the page where the event occurred.
- **Example**: `clients:cardsContainer`

### PAGE_ENTITY_ID

- **Type**: Id
- **Description**: The unique entity identifier of the event.
- **Example**: `0013000000I3zJAAAZ`

### PAGE_ENTITY_TYPE

- **Type**: String
- **Description**: The entity type of the event.
- **Examples**: `Task`, `Account`

### PAGE_START_TIME

- **Type**: Number
- **Description**: The time when the page was initially loaded, measured in milliseconds.
- **Example**: `1471564788642`

### PAGE_URL

- **Type**: String
- **Description**: Relative URL of the top-level Lightning Experience or Salesforce mobile app page that the user opened. The page can contain one or more Lightning components. Multiple record IDs can be associated with `PAGE_URL`.
- **Example**: `/sObject/0064100000JXITSAA5/view`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### SDK_APP_TYPE

- **Type**: String
- **Description**: The mobile SDK application type.
- **Possible values**:

  - `HYBRID`
  - `HYBRIDLOCAL`
  - `HYBRIDREMOTE`
  - `NATIVE`
  - `REACTNATIVE`

### SDK_APP_VERSION

- **Type**: String
- **Description**: The mobile SDK application version number.
- **Example**: `5.0`

### SDK_VERSION

- **Type**: String
- **Description**: The mobile SDK version number.
- **Example**: `2.1.0`

### SESSION_KEY

- **Type**: String
- **Description**: The user’s unique session ID. You can use this value to identify all events in Lightning Experience within a session. When a user logs out and logs in again, a new session is started.
- **Example**: `cdd09305cb6babf34059e27f70e47f1b11dec868`

### STACK_TRACE

- **Type**: String
- **Description**: The stack trace contains the location in the code where the error occurred along with the calling frames that led to the error.

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### UI_EVENT_ID

- **Type**: String
- **Description**: ID of the Lightning event type.
- **Possible values**:

  - `ltng:error`
  - `ltng:interaction`
  - `ltng:pageView`
  - `ltng:performance`

### UI_EVENT_SEQUENCE_NUM

- **Type**: Number
- **Description**: An auto-incremented sequence number of the current event since the session started.

### UI_EVENT_SOURCE

- **Type**: String
- **Description**: The source of the error event.
- **Examples**: Here are some examples of error flags returned in this field.

  - `AuraError`
  - `Error`
  - `InvalidStateError`
  - `RangeError`
  - `ReferenceError`
  - `SecurityError`
  - `SyntaxError`
  - `TypeError`
  - `unknown`

### UI_EVENT_TIMESTAMP

- **Type**: Number
- **Description**: The time at which this event occurred, measured in milliseconds.
- **Example**: `1479769912796`

### UI_EVENT_TYPE

- **Type**: String
- **Description**: The type of error event.
- **Examples**: `error`, `info`, `warn`

### USER_AGENT

- **Type**: String
- **Description**: The numeric code for the type of client used to make the request (for example, browser, application, or API) as a string.

### USER_ID

- **Type**: String
- **Description**: The 15-character ID of the user accessing Salesforce services through the UI or API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`

### USER_TYPE

- **Type**: String
- **Description**: The category of user license of the user accessing Salesforce services through the UI or API.
- **Possible values**:

  - `A` - Automated Process
  - `b` - High Volume Portal
  - `C` - Customer Portal User
  - `D` - External Who
  - `F` - Self Service
  - `G` - Guest
  - `L` - Package License Manager
  - `N` - Salesforce to Salesforce
  - `n` - CSN Only
  - `O` - Power Custom
  - `o` - Custom
  - `P` - Partner
  - `p` - Customer Portal Manager
  - `S` - Standard
  - `X` - Salesforce Administrator
