---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c3b1288f874e98b19b27b39944dd9e765bcdfbf11598846a5b5aadaeb3f987b3
title: Concurrent Long-Running Apex Limit Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-concurrentlongrunningapexlimit.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-concurrentlongrunningapexlimit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82a6a4293dcba873c2a4208d5f5f73f167f5e0af98ed88fc8c6354fdcc1c3d3d
products:
  - Salesforce Platform
---

# Concurrent Long-Running Apex Limit Event Type

Concurrent Long-Running Apex Limit events contain information about long-running concurrent Apex requests in your org that Salesforce terminated after reaching your org’s concurrency limit. Requests with an established Apex context that execute for 5 seconds are counted towards your org’s limit of concurrent long-running requests. (Asynchronous requests don’t count towards the limit.) When the long-running requests exceed the org default limit, all new Apex invocation requests are denied. This event type is available in the EventLogFile object in API version 45.0 and later.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `ConcurrentLongRunningApexLimit`.

### NUMBER_REQUESTS

- **Type**: Number
- **Description**: Count of requests with an established Apex context executing for longer than 5 seconds in your org.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### REQUEST_URI

- **Type**: String
- **Description**: URI of the long-running Apex request that Salesforce terminated.
- **Example**: `/apex/ApexClassName`

### REQUESTS_LIMIT

- **Type**: Number
- **Description**: Maximum count of requests with an established Apex context that can execute for longer than 5 seconds. When `NUMBER_REQUESTS` reaches this limit, then additional long-running Apex requests are terminated.

  **note:** Asynchronous requests don’t count towards the limit. See Apex Developer Guide: [Execution Governors and Limits](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html).

- **Example**: `10`

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`
