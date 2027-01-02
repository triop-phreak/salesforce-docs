---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e69dc7f6a0d9250b4b88a62cd50bfca5fe003c0dfb3959908da685a8e79343a8
title: Apex Trigger Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-apextrigger.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-apextrigger.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c0d1d0f8243dffea4af0b9786c5309a96298b09382fc423919c51617fb89770
products:
  - Salesforce Platform
---

# Apex Trigger Event Type

An Apex Trigger event is emitted one time per trigger execution, after the trigger has executed. The event contains trigger execution details, including the trigger name and the target object.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### BOT_IDENTIFIER

- **Type**: String
- **Description**: The ID of the bot.

### BOT_SESSION_IDENTIFIER

- **Type**: String
- **Description**: The bot session ID.

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that is using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.
- **Example**: `96.43.144.26`

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds is used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### DB_TOTAL_TIME

- **Type**: Number
- **Description**: Time (in milliseconds) spent waiting for database processing in aggregate for all operations in the request. Compare this field to `CPU_TIME` to determine whether performance issues are occurring in the database layer or in your own code.

### ENTITY_NAME

- **Type**: String
- **Description**: The name of the object affected by the trigger.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `ApexTrigger`.

### EXEC_TIME

- **Type**: Number
- **Description**: The end-to-end Apex execution time (in milliseconds).

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### ORGANIZATION_ID

- **Type**: ID
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### PLANNER_IDENTIFIER

- **Type**: String
- **Description**: The ID of the agent planner.

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`. For example, an Apex Trigger event has the same `REQUEST_ID` as the corresponding [Apex Execution event](https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-apexexecution.md).
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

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

### RUN_TIME

- **Type**: Number
- **Description**: This field is always null. To view the end-to-end Apex execution time (in milliseconds), refer to the `EXEC_TIME` field.

### SESSION_KEY

- **Type**: String
- **Description**: The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.
- **Example**: `d7DEq/ANa7nNZZVD`

### TIMESTAMP

- **Type**: String
- **Description**: The end of the execution time in GMT.
- **Example**: `20130715233322.670`

### TIMESTAMP_DERIVED

- **Type**: DateTime
- **Description**: The access time of Salesforce services in ISO8601-compatible format (`YYYY-MM-DDTHH:MM:SS.sssZ`). The timezone is GMT.
- **Example**: `2015-07-27T11:32:59.555Z`

### TRIGGER_ID

- **Type**: String
- **Description**: The 15-character ID of the trigger that was fired.

### TRIGGER_NAME

- **Type**: String
- **Description**: For triggers coming from managed packages, `TRIGGER_NAME` includes a namespace prefix separated with a `.` character. If no namespace prefix is present, the trigger is from an unmanaged trigger.
- **Examples**:

  - `examplePackage.managedExampleTrigger` - Managed trigger from the `examplePackage` namespace
  - `unmanagedExampleTrigger` - Unmanaged trigger

### TRIGGER_TYPE

- **Type**: String
- **Description**: The type of this trigger.
- **Possible values**:

  - `AfterInsert`
  - `AfterUpdate`
  - `BeforeInsert`
  - `BeforeUpdate`

### URI

- **Type**: String
- **Description**: The URI of the page that’s receiving the request.
- **Example**: `/home/home.jsp`

### URI_ID_DERIVED

- **Type**: ID
- **Description**: The 18-character case-insensitive ID of the URI of the page that’s receiving the request.

### USER_ID

- **Type**: ID
- **Description**: The 15-character ID of the user who is using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: ID
- **Description**: The 18-character case-insensitive ID of the user who is using Salesforce services through the UI or the API.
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
