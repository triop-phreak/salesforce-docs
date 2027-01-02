---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b9ca712e5e1a97104f472b50618801860258b029d63ac7b711f86ff93739350
title: Apex Callout Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-apexcallout.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-apexcallout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d2a6cc94efd3d03871d41d4fae98ed5b9a68941e6f6896ffe5289802ad755c3
products:
  - Salesforce Platform
---

# Apex Callout Event Type

Apex Callout events contain details about callouts (external requests) during Apex code execution.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### BOT_IDENTIFIER

- **Type**: string
- **Description**: The ID of the bot.

### BOT_SESSION_IDENTIFIER

- **Type**: string
- **Description**: The bot session ID.

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.
- **Example**: `96.43.144.26`

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `ApexCallout`.

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.- **Example**: `GeJCsym5eyvtEK2I`

### METHOD

- **Type**: String
- **Description**: The HTTP method of the callout.
- **Examples**: `GET`, `POST`, `PUT`, and so on.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### PLANNER_IDENTIFIER

- **Type**: string
- **Description**: The ID of the agent planner.

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### REQUEST_SIZE

- **Type**: Number
- **Description**: The size of the callout request body, in bytes.

### RESPONSE_SIZE

- **Type**: Number
- **Description**: The size of the callout response, in bytes.

### RUN_TIME

- **Type**: Number
- **Description**: Not used for this event type. Use the `TIME` field instead.

### SESSION_KEY

- **Type**: String
- **Description**: The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.
- **Example**: `d7DEq/ANa7nNZZVD`

### STATUS_CODE

- **Type**: Number
- **Description**: The HTTP status code for the response.

### SUCCESS

- **Type**: Boolean
- **Description**: Indicates if the HTTP callout was sent and a response was returned (1) or not (0).

### TIME

- **Type**: Number
- **Description**: The amount of time that the request took in milliseconds (ms).

### TIMESTAMP

- **Type**: String
- **Description**: The access time of Salesforce services in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). Timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### TYPE

- **Type**: String
- **Description**: The type of Apex callout.
- **Example**: `REST` or `AJAX`

### URI

- **Type**: String
- **Description**: The URI of the page that’s receiving the request.
- **Example**: `/home/home.jsp`

### URI_ID_DERIVED

- **Type**: ID
- **Description**: The 18-character case-insensitive ID of the URI of the page that’s receiving the request.

### URL

- **Type**: String
- **Description**: The callout endpoint URL.
- **Example**: `www.salesforce.com`

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`
