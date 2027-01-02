---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64996d49a221685606f85b29ae9cc15fa368e6a03748662f757726210926f115
title: Bulk API 2.0 Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-bulkapi2.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-bulkapi2.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f19ebaaa5c958da12407b3906ef3a3bc307a843303963b6aeaf13f89a7388cd
products:
  - Salesforce Platform
---

# Bulk API 2.0 Event Type

BulkApi2 events contain details about Bulk API 2.0 requests.

**note:** This event type does not include Bulk API requests. For information about the BulkApi event type, see [Bulk API Event Type](https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-bulkapi.md).

You can monitor the following Bulk API 2.0 parameters:

- The type of data processed via Bulk API 2.0 operations, and how much of that data was processed.
- Bulk API 2.0 limits.
- For jobs, track how long it takes to complete, database, and CPU usage.
- Understand users and the operations they performed.
- Detailed errors and failures.

BulkApi2 events represent the steps in the Bulk API 2.0 workflow and changes in job state.

For a Bulk API 2.0 **Ingest** job, an event is emitted when a job is marked:

- `created`
  **note:** For multipart requests, there is no `created` event emitted, only an `uploadComplete` event.
- `uploadComplete`
- `inProgress`
- `with a processing update`
- `complete`
- `aborted`
- `deleted`

For a Bulk API 2.0 **Query** job, an event is emitted when a job is marked:

- `created`
- `uploadComplete`
- `inProgress`
- `with a processing update`
- `complete`
- `aborted`
- `deleted`

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.
- **Example**: `96.43.144.26`

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### ENTITY_TYPE

- **Type**: String
- **Description**: The type of entity that Bulk API 2.0 used.
- **Examples**: `Account`, `Contact`

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `BulkApi2`.

### JOB_ID

- **Type**: String
- **Description**: The 15-character ID of the Bulk API 2.0 job.

### JOB_STATUS

- **Type**: String
- **Description**: The job’s current status.

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### OPERATION_TYPE

- **Type**: String
- **Description**: The type of Bulk API 2.0 operation that was performed.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### RECORDS_FAILED

- **Type**: Number
- **Description**: The total number of records that failed.
- **Example**: `150`

### RECORDS_PROCESSED

- **Type**: Number
- **Description**: Number of records processed for this event.
- **Example**: `980`

  **note:** The number of records processed is reported differently for ingest and query jobs.

  For _ingest_ jobs:

  - Events with a status of `InProgress` report (if applicable) the number of records processed.

  For _query_ jobs:

  - Events with a status of `JobComplete` or `InProgress` report (if applicable) the number of records processed.

### RESULT_SIZE_MB

- **Type**: Number
- **Description**: Number of megabytes returned in query. Empty for ingest jobs.
- **Example**: `670`

  **note:** RESULT_SIZE_MB currently does not emit events, but is shown here as a placeholder for future enhancement.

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
- **Description**: The 18-character case-safe ID of the URI of the page that’s receiving the request.

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-safe ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`
