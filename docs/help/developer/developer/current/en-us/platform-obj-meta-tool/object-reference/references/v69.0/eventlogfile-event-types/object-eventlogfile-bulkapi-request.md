---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db0c6568c7607fd50c9f601f02113a24fd1b684df0f3340d542b96848ac09a6f
title: Bulk API Request Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-bulkapi-request.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-bulkapi-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 001c15d2ea4055d9338b67d9284018e44c2481fa091a09030de09208c44e32bb
products:
  - Salesforce Platform
---

# Bulk API Request Event Type

The Bulk API request event captures when Bulk API requests are received to create a job, update a job, create a batch, update a batch, and when a job completes.

**note:** This event type doesn’t include Bulk API 2.0 requests. For information about the BulkApi2 event types, see [Bulk API 2.0 Event Type](https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-bulkapi2.md).

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### API_VERSION

- **Type**: Number
- **Description**: The API version.

### BATCH_ID

- **Type**: String
- **Description**: The 15-character ID of the Bulk API batch.

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.
- **Example**: `96.43.144.26`

### CLIENT_NAME

- **Type**: EscapedString
- **Description**: The name of the client making the request.

### CONCURRENCY_MODE

- **Type**: String
- **Description**: The concurrency mode selected by the user.

### CONNECTED_APP_ID

- **Type**: String
- **Description**: The ID of the connected app making a request.

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### ERROR_MESSAGE

- **Type**: EscapedString
- **Description**: The type of entity that the Bulk API used.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `BulkApiRequest`.

### JOB_ID

- **Type**: String
- **Description**: The 15-character ID of the Bulk API job.

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### OPERATION_TYPE

- **Type**: String
- **Description**: The type of Bulk API operation.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### REQUEST_PATH

- **Type**: String
- **Description**: The path of the request.

### RUN_TIME

- **Type**: Number
- **Description**: The amount of time that the request took in milliseconds.

### SESSION_KEY

- **Type**: String
- **Description**: The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.
- **Example**: `d7DEq/ANa7nNZZVD`

### STATUS_CODE

- **Type**: Number
- **Description**: The HTTP Status code indicating whether the batch was successful.

### SUCCESS

- **Type**: Boolean
- **Description**: Whether the batch was successful.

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

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the URI of the page that’s receiving the request.

### USER_ID

- **Type**: Id
- **Description**: The ID of the user making the request.

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`
