---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 834b838fd87235a59893fa07e624cb7db271313d56db7ffc9b9315d4df8ea892
title: Composite API Subrequest Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-composite-api-subrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-composite-api-subrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48e94faf7082a5f0703561c2c6b4a7bb7dbebb5239fce2b866b04906f5576734
products:
  - Salesforce Platform
---

# Composite API Subrequest Event Type

Composite API subrequest events contain details about composite API subrequests. One composite API subrequest event is generated for each subrequest or collated set of subrequests. For example, if a composite API request contains five subrequests and four of the subrequests are collated, then two composite API subrequest events are generated. This example also applies to composite graph API. This event type is available in API version 64.0 and later.

## Fields

### CANCELLED_REASON

- **Type**: String
- **Description**: If the subrequest was canceled, shows the reason.

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using the API.

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds to complete the request.

### DB_TOTAL_TIME

- **Type**: Number
- **Description**: Time (in nanoseconds) spent waiting for database processing in aggregate for all operations in the subrequest or set of collated subrequests. Compare this field to `CPU_TIME` to determine whether performance issues are occurring in the database layer or in your own code.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of the event. The value is always `CompositeApiSubrequest`.

### INITIAL_REFERENCE_IDS

- **Type**: String
- **Description**: The original reference IDs of subrequests that were collated into the current subrequest.

### IS_CANCELLED

- **Type**: boolean
- **Description**: True if the subrequest call was canceled.

### LOGIN_KEY

- **Type**: String
- **Description**: Identifies all related events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### METHOD

- **Type**: String
- **Description**: The HTTP method of the request.

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization that made the request.
- **Example**: `00D000000000123`

### REQUEST_ID

- **Type**: String
- **Description**: A unique ID identifying the composite API request.

### REQUEST_STATUS

- **Type**: String
- **Description**: The status of the subrequest or collated set of subrequests. This field can have a blank value.
- **Possible values**:

  - `S` - Success. Salesforce handled the request successfully. If an Apex controller throws an exception, this status is also returned.
  - `F` - Failure. Typically 4xx or 5xx HTTP codes, such as no permission to view page, page took too long to render, page is read-only.
  - `U` - Undefined
  - `A` - Authorization Error
  - `R` - Redirect. Typically a 3xx HTTP code, possibly initiated by an Apex controller in a Visualforce page.
  - `N` - Not Found. 404 error.

### RUN_TIME

- **Type**: Number
- **Description**: The amount of time in milliseconds to complete the request.

### SESSION_KEY

- **Type**: String
- **Description**: The user’s unique session ID. You can use this value to identify all user events within a session.
- **Example**: `20130715233322.670`

### STATUS_CODE

- **Type**: Number
- **Description**: The HTTP status code for the response.

### SUCCESS

- **Type**: boolean
- **Description**: True if the subrequest call succeeded.

### TIMESTAMP

- **Type**: String
- **Description**: The date and time that the event was generated.

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The date and time, in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`), that the event was generated. The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### URI

- **Type**: String
- **Description**: The resource URI.

### URI_ID_DERIVED

- **Type**: ID
- **Description**: The 18-character case-insensitive ID of the URI of the page that’s receiving the request.

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user that’s using the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user that’s using the API.
- **Example**: `00590000000I1SNIA0`

### USER_TYPE

- **Type**: String
- **Description**: The category of user license.
- **Possible values**:

  - `CsnOnly` - Users whose access to the application is limited to Chatter. This user type includes Chatter Free and Chatter moderator users.
  - `CspLitePortal` - CSP Lite Portal license. Users whose access is limited because they’re organization customers and they access the application through a customer portal or an Experience Cloud site.
  - `CustomerSuccess` - Customer Success license. Users whose access is limited because they’re organization customers and they access the application through a customer portal.
  - `Guest` - Users whose access is limited so that your customers can view and interact with your site without logging in.
  - `PowerCustomerSuccess` - Power Customer Success license. Users whose access is limited because they’re organization customers and they access the application through a customer portal. Users with this license type can view and edit data that they directly own or data owned by or shared with users below them in the customer portal role hierarchy.
  - `PowerPartner` - Power Partner license. Users whose access is limited because they’re partners and they typically access the application through a partner portal or site.
  - `SelfService` - Users whose access is limited because they’re organization customers and they access the application through a self-service portal.
  - `Standard` - Standard user license. This user type also includes Salesforce Platform and Salesforce Platform One user licenses and admins for this org.
