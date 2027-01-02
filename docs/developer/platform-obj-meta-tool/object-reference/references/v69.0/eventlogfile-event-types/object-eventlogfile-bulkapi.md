---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4c2c986be6a7e20c557491a11dfe1fa352570fa197606f8793749ff8bb1d7b4
title: Bulk API Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-bulkapi.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-bulkapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff829faaa301d20ef8c2dfb3d35c5731c94643076f3fde69b68654b5f260fecd
products:
  - Salesforce Platform
---

# Bulk API Event Type

Bulk API events contain details about Bulk API requests.

**note:** This event type does not include Bulk API 2.0 requests. For information about the BulkApi2 event type, see [Bulk API 2.0 Event Type](https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-bulkapi2.md).

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### BATCH_ID

- **Type**: String
- **Description**: The 15-character ID of the Bulk API batch.

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.
- **Example**: `96.43.144.26`

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### ENTITY_TYPE

- **Type**: String
- **Description**: The type of entity that the Bulk API used.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `BulkApi`.

### JOB_ID

- **Type**: String
- **Description**: The 15-character ID of the Bulk API job.

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### MESSAGE

- **Type**: EscapedString
- **Description**: Any success or error message that’s associated with the request.

### NUMBER_FAILURES

- **Type**: Number
- **Description**: The number of failures that were returned with the request.

### OPERATION_TYPE

- **Type**: String
- **Description**: The type of Bulk API operation that was performed.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### ROWS_PROCESSED

- **Type**: Number
- **Description**: The number of rows that were processed in the request.
- **Example**: `150`

### RUN_TIME

- **Type**: Number
- **Description**: The amount of time that the request took in milliseconds.

### SESSION_KEY

- **Type**: String
- **Description**: The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.
- **Example**: `d7DEq/ANa7nNZZVD`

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
