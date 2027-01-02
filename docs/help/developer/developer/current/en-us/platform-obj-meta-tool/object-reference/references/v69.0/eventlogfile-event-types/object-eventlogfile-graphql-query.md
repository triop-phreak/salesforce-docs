---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c2e28231fad78d55dd410d190eae8705b766855f997f8ab1615248e2f0bc0d62
title: GraphQL Query Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/eventlogfile-event-types/object-eventlogfile-graphql-query.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-graphql-query.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6920d3d1867389752ac1c8801a677f1c95e336e7ef890cff8268819669ca1ed
products:
  - Salesforce Platform
---

# GraphQL Query Event Type

GraphQL Query events contain information about executed queries, including total execution time, the number of invocations, and any reported errors.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### ACTUAL_COST

- **Type**: Number
- **Description**: The actual cost of the GraphQL query execution, calculated after the query runs. Cost is a relative, unitless value based on the query’s complexity, such as the number of fields and records it resolves. It doesn’t represent a monetary amount or CPU time.

### APP_TYPE

- **Type**: String
- **Description**: The name of the application that the user accessed.

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.
- **Example**: `96.43.144.26`

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### ELAPSED_TIME_MS

- **Type**: Number
- **Description**: The time, in milliseconds, that it took for the GraphQL query to complete.

### ESTIMATED_COST

- **Type**: Number
- **Description**: The estimated upper-bound cost of the GraphQL query, calculated before the query runs. Cost is a relative, unitless value. Compare it with `ACTUAL_COST`.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event.

### EXCEPTION

- **Type**: String
- **Description**: Exception message if the request encountered an error. Empty indicates successful execution.

### GRAPH_QL_API_ORG_PREF_FOR_GUEST_USERS

- **Type**: Boolean
- **Description**: Indicates whether the “Block GraphQL API access for guest users” org preference was enabled (`true`) and guest user access to GraphQL was blocked when the request was logged. The `false` value means the preference was off and is the default value. Empty if the preference value couldn’t be determined.

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### OPERATION_NAME

- **Type**: String
- **Description**: The name of the GraphQL query. If the query was anonymous (i.e., no name was provided in the query string), this field will usually be empty or null in the logs.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### QUERY

- **Type**: String
- **Description**: The GraphQL JSON query.

### QUERY_LENGTH

- **Type**: Number
- **Description**: The length of the GraphQL JSON query in characters.

### RAW_SOQL_RECORDS_SIZE

- **Type**: Number
- **Description**: The response size, in bytes, of the raw SOQL records retrieved to resolve the GraphQL query.

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `TID:000000000000c00fff`

### RUN_TIME

- **Type**: Number
- **Description**: The amount of time that the request took in milliseconds.

### SESSION_KEY

- **Type**: String
- **Description**: The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.
- **Example**: `d7DEq/ANa7nNZZVD`

### TIMESTAMP

- **Type**: String
- **Description**: The time that the flow was executed in GMT.
- **Example**: `20210606032436.520`

### TIMESTAMP_DERIVED

- **Type**: CHECK
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`) The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### TOTAL_PAGE_RECORDS_COUNT

- **Type**: Number
- **Description**: The total number of records returned by the GraphQL query. The value is the sum of the record counts of all record connections in the response, including parent, child, nested, and analytics queries.

### TRACKED_EXPENSIVE_FETCHERS_SIZE

- **Type**: Number
- **Description**: The response size, in bytes, of the data returned by tracked expensive data fetchers, such as record queries, record aggregates, and setup queries. Includes GraphQL connection metadata, such as `edges` and `pageInfo`.

### URI

- **Type**: String
- **Description**: The URI of the page that’s receiving the request.
- **Example**: `/home/home.jsp`

### URI_ID_DERIVED

- **Type**: String
- **Description**: The 18-character case-insensitive ID of the URI of the page that’s receiving the request.

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who executed the flow through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: String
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

### VARIABLES

- **Type**: String
- **Description**: A JSON string containing the name-value pairs of the variables used in the GraphQL operation.
