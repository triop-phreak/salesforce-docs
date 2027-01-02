---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 735ff9909b83883617d40b65184ee15f48a04b02e09d9ea823b3849a6a175f2c
title: SOAP API Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-soapapi.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-soapapi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d34c62042d4aa986da78c41d6505fd02393b3dadbcc6ed6f655435d14b5cb37
products:
  - Salesforce Platform
---

# SOAP API Event Type

SOAP API events contain details about your org's SOAP API request activity.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### API_TYPE

- **Type**: String
- **Description**: The type of API request.
- **Possible values**:

  - `D` - Apex Class
  - `E` - SOAP Enterprise
  - `M` - SOAP Metadata
  - `P` - SOAP Partner
  - `S` - SOAP Apex
  - `T` - SOAP Tooling
  - `f` - Feed
  - `l` - Live Agent
  - `p` - SOAP ClientSync

### API_VERSION

- **Type**: String
- **Description**: The version of the API that’s being used.
- **Example**: `36.0`

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.
- **Example**: `96.43.144.26`

### CLIENT_NAME

- **Type**: String
- **Description**: The name of the client that’s using Salesforce services. This field is an optional parameter that can be passed in API calls. If blank, the caller didn't specify a client in the `CallOptions` header.

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### DB_BLOCKS

- **Type**: Number
- **Description**: Indicates how much activity is occurring in the database. A high value for this field suggests that adding indexes or filters on your queries would benefit performance.

### DB_CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds to complete the request. Indicates the amount of activity taking place in the database layer during the request.

### DB_TOTAL_TIME

- **Type**: Number
- **Description**: The time in nanoseconds for a database round trip. Includes time spent in the JDBC driver, network to the database, and `DB_CPU_TIME`. Compare this field to `CPU_TIME` to determine whether performance issues are occurring in the database layer or in your own code.

### ENTITY_NAME

- **Type**: Set
- **Description**: The name of the object accessed by the API request.
- **Examples**: `Account`, `Opportunity`, `Contact`, and so on

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `API`.

### EXCEPTION_MESSAGE

- **Type**: String
- **Description**: The exception message for a SOAP API request. An exception message gives details about errors in handling an API request, such as why an API request failed.
- **Example**: `common.exception.ApiException: startDate cannot be more than 30 days ago`

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### METHOD_NAME

- **Type**: String
- **Description**: The name of the calling Apex method.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### QUERY

- **Type**: String
- **Description**: The data that was queried.

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### REQUEST_SIZE

- **Type**: Number
- **Description**: The size of the callout request body, in bytes.

### REQUEST_STATUS

- **Type**: String
- **Description**: The status of the request for a page view or user interface action. This field can have a blank value.
- **Possible values**:

  - `S` - Success. Salesforce handled the request successfully. If an Apex controller throws an exception, this status is also returned.
  - `F` - Failure. Typically 4xx or 5xx HTTP codes, such as no permission to view page, page took too long to render, page is read-only.
  - `U` - Undefined
  - `A` - Authorization Error
  - `R` - Redirect. Typically a 3xx HTTP code, possibly initiated by an Apex controller in a Visualforce page.
  - `N` - Not Found. 404 error.

### RESPONSE_SIZE

- **Type**: Number
- **Description**: The size of the callout response, in bytes.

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
- **Description**: The category of user license.
- **Possible values**:

  - `CsnOnly` - Users whose access to the application is limited to Chatter. This user type includes Chatter Free and Chatter moderator users.
  - `CspLitePortal` - CSP Lite Portal license. Users whose access is limited because they’re organization customers and access the application through a customer portal or an Experience Cloud site.
  - `CustomerSuccess` - Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal.
  - `Guest` - Users whose access is limited so that your customers can view and interact with your site without logging in.
  - `PowerCustomerSuccess` - Power Customer Success license. Users whose access is limited because they’re organization customers and access the application through a customer portal. Users with this license type can view and edit data they directly own or data owned by or shared with users below them in the customer portal role hierarchy.
  - `PowerPartner` - Power Partner license. Users whose access is limited because they’re partners and typically access the application through a partner portal or site.
  - `SelfService` - Users whose access is limited because they’re organization customers and access the application through a self-service portal.
  - `Standard` - Standard user license. This user type also includes Salesforce Platform and Salesforce Platform One user licenses, and admins for this org.
