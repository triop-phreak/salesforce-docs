---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67fc67359da1d9a3064af53e9fd5bbfde003217aebe11fd4c8b6e7622c2ea0d4
title: Continuation Callout Summary Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-continuationcalloutsummary.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-continuationcalloutsummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7205e62ac264a63cadd618258e144f4393f5fc1d76999d716d899f9c23795b3b
products:
  - Salesforce Platform
---

# Continuation Callout Summary Event Type

Continuation Callout Summary events contain information about all of the asynchronous callouts performed during a transaction, their response status codes, execution times, and URL endpoint destinations. This event type is available in the EventLogFile object in API version 43.0 and later.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or the [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### CONTINUATION_ID

- **Type**: String
- **Description**: A unique ID identifying a sequence of events within a request.
- **Example**: SFDC-Continuation-14e3cg85-961d-389e-7bz1-3d171543162a

### DURATION

- **Type**: Number
- **Description**: Total duration of continuation, in milliseconds.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `ContinuationCalloutSummary`.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### ORIGIN_REQUEST_ID

- **Type**: Id
- **Description**: The ID of the request that initiated a callout.
- **Example**: `TID:5ILoVKlztX_rDDJcp7`

### REQUEST_FORM_SIZE

- **Type**: String
- **Description**: Continuation request form size, in bytes. Depending on how many HTTP requests were used in a continuation, this field can contain up to three space-separated values.

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### RESPONSE_SIZE

- **Type**: String
- **Description**: The size of the callout response, in bytes. Depending on how many HTTP requests were used in a continuation, this field can contain up to three space-separated values.

### STATUS_CODE

- **Type**: String
- **Description**: The HTTP status or internal code returned by the remote endpoint. A status code of 200 indicates that the request was successful. Other status code values indicate the type of problem that was encountered. Depending on how many HTTP requests were used in a continuation, this field can contain up to three space-separated values.
- **Examples**:

  - 2000 — The timeout was reached, and the server didn’t get a chance to respond.
  - 2001 — There was a connection failure.
  - 2002 — Exceptions occurred.
  - 2003 — The response hasn’t arrived (which also means that the Apex asynchronous callout framework hasn’t resumed).
  - 2004 — The response size is too large (greater than 1 MB).

### SUCCESS

- **Type**: Boolean
- **Description**: Indicates whether the continuation was successful (1) or not (0).

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### URL

- **Type**: String
- **Description**: The callout endpoint URL. Depending on how many HTTP requests were used in a continuation, this field can contain up to three space-separated values.
- **Example**: `http://prod.location.amazonaws.com:1000/orders/order/_search`

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`

### VF_CONTROLLER_SIZE

- **Type**: String
- **Description**: Continuation Visualforce controller size, in bytes. Depending on how many HTTP requests were used in a continuation, this field can contain up to three space-separated values.
