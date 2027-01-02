---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a272a4d58d39929dba308d2f82cb2abeb9f2d5ca650f8e017adb836edfc5be5
title: Wave Performance Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-waveperformance.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-waveperformance.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b356e134399ca2ffbf5b00ad76b274b62c8db7eae47efb88a74b03992bde252e
products:
  - Salesforce Platform
---

# Wave Performance Event Type

Wave Performance events help you track trends in your Analytics performance.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.
- **Example**: `96.43.144.26`

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### EPT

- **Type**: Number
- **Description**: The experienced page time in milliseconds.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `WavePerformance`.

### IS_INITIAL

- **Type**: Boolean
- **Description**: Indicates whether the event is for the initial load of dashboard (`true`) or not (`false`).

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### NAME

- **Type**: String
- **Description**: The asset title or query string.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### QUERY_ID

- **Type**: String
- **Description**: This field is deprecated in API version 50.0. The number of queries can be determined using the [URI Event Type](https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-uri.md) logs.

### RECORD_ID

- **Type**: String
- **Description**: The Salesforce ID of the CRM Analytics object.

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### RUN_TIME

- **Type**: Number
- **Description**: The amount of time that the request took in milliseconds.

### SESSION_KEY

- **Type**: String
- **Description**: The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.
- **Example**: `d7DEq/ANa7nNZZVD`

### TAB_ID

- **Type**: String
- **Description**: The ID of the particular Analytics tab in the user interface.
- **Example**: `dashboard-0FKB0000000Ec64GDK`

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### TYPE

- **Type**: String
- **Description**: The CRM Analytics object type. This field is scheduled for deprecation in API version 59.0. Use the new `IS_INITIAL` field to determine the log line type.

### URI

- **Type**: String
- **Description**: The URI of the page that’s receiving the request.
- **Example**: `/home/home.jsp`

### URI_ID_DERIVED

- **Type**: ID
- **Description**: The 18-character case-insensitive ID of the URI of the page that’s receiving the request.

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`

### VIEW_MODE

- **Type**: String
- **Description**: The view mode for the CRM Analytics asset.
- **Possible values**: `view`, `edit`, `present`, `json`, `print`

### WAVE_SESSION_ID

- **Type**: String
- **Description**: The ID of a particular session of CRM Analytics. Use this field to determine which log lines originated from a particular session.

### WAVE_TIMESTAMP

- **Type**: Number
- **Description**: The time at which this log line was generated.
