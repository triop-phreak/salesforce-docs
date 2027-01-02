---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 90c2d67bb2b93f31568f96655a3385ee46945bc3034af4c1390ccd63e37379e9
title: Pricing Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-pricing.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-pricing.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 624d4fb78a7863a14893e76bf182efbbff0d2c5bcccb9d30f37a584fcf6c02b9
products:
  - Salesforce Platform
---

# Pricing Event Type

Pricing events contain information about pricing procedures that were executed, including details such as pricing procedures used, the pricing APIs, and pricing details and status.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”. If the user’s session context isn't available, this field returns a blank value.

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `Pricing`.

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000062`

### PRICING_API_ENDPOINT

- **Type**: String
- **Description**: The starting point of the Pricing API or Headless Pricing API.
- **Example**: `Pricing API`

### PRICING_DETAILS

- **Type**: String
- **Description**: The details of the pricing event that describes if the pricing API was executed or failed.
- **Example**: `Pricing element was processed`

### PRICING_ERROR_CODE

- **Type**: String
- **Description**: The API error code that appears when‌ pricing execution fails. If there is no error, the value is `null`.
- **Example**: `INTERNAL_ERROR`

### PRICING_LOG_NAME

- **Type**: String
- **Description**: The detailed pricing log message generated.
- **Example**: `The Headless Pricing API was run in:{0}`

### PRICING_PROCEDURE

- **Type**: String
- **Description**: The name of the pricing procedure used to perform pricing calculations.
- **Example**: `Default Pricing Procedure`

### PRICING_STATUS

- **Type**: String
- **Description**: The status of the request for pricing execution.
- **Examples**: `Completed`, `Failed`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.

### RUN_TIME

- **Type**: Number
- **Description**: The amount of time that the request took in milliseconds.
- **Example**: `1851629863`

### SESSION_KEY

- **Type**: String
- **Description**: The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.

### TIMESTAMP

- **Type**: String
- **Description**: The time that the pricing was executed in GMT.
- **Example**: `20170606170000.000`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The time that the pricing was executed in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2017-06-06T1700.000Z`

### URI

- **Type**: String
- **Description**: The URI of the page that’s receiving the request.
- **Example**: `/home/home.jsp`

### URI_ID_DERIVED

- **Type**: ID
- **Description**: The 18-character case-insensitive ID of the URI of the page that’s receiving the request.

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who executed pricing through the UI or the API.
- **Example**: `005SG000000eu6j`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `001xx0000000useAAA`
