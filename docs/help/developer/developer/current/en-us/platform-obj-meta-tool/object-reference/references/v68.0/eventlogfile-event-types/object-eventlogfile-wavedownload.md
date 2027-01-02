---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb60082da717bd0cfb1e64b277690aba78732f303396d3fabf6686cedfc7fc52
title: Wave Download Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-wavedownload.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-wavedownload.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5c961a8c4253b396b5cf29881f0e966e4b0b313d72013a739bba4726bb734b39
products:
  - Salesforce Platform
---

# Wave Download Event Type

Wave Download events represent downloads made from lens explorations and dashboard widgets in the CRM Analytics user interface. A Wave Download event type is captured when a user downloads images (`.png`), Microsoft® Excel® data (`.xls`), or comma-separated values (`.csv`) files.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### ASSET_ID

- **Type**: ID
- **Description**: The ID of the asset the user downloads from.

### ASSET_TYPE

- **Type**: String
- **Description**: The type of the asset the user downloads from.
- **Possible values**:

  - `Lens` - A _lens_ is a view into a dataset used in an exploratory mode or to get insight to a specific business question. The lens can be saved and shared independently. It can also be clipped to a dashboard.
  - `Dashboard` - A _dashboard_ is a curated set of charts, metrics, and tables based on the data in one or more lenses.

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.
- **Example**: `96.43.144.26`

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### DATASET_IDS

- **Type**: String
- **Description**: Comma-separated list of IDs of utilized data sets.

### DOWNLOAD_ERROR

- **Type**: String
- **Description**: The message for the error blocking the download request, if any.

### DOWNLOAD_FORMAT

- **Type**: String
- **Description**: The data format of the export.
- **Possible values**:

  - `png` - Image
  - `csv` - Comma-separated values
  - `xls` - Microsoft Excel

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `WaveDownload`.

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### NUMBER_OF_RECORDS

- **Type**: Number
- **Description**: The number of records exported.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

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

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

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

### USER_TYPE

- **Type**: String
- **Description**: The type of Salesforce user.

### WAVE_SESSION_ID

- **Type**: String
- **Description**: The ID of a particular session of CRM Analytics. Use this field to determine which log lines originated from a particular session.

### WAVE_TIMESTAMP

- **Type**: Number
- **Description**: The time at which this log line was generated.
