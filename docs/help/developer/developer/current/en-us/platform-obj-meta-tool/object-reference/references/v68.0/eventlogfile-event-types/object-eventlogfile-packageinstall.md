---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd0d59afc01198a006a72c09a8d0c954db7e241204654ccf2a591e37e5634264
title: Package Install Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-packageinstall.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-packageinstall.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 95a253ec3f24131488f5c853d296967b2b7dee3b0a27a6bed94957977314970f
products:
  - Salesforce Platform
---

# Package Install Event Type

Package Install events contain details about package installation in the organization.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.
- **Example**: `96.43.144.26`

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `PackageInstall`.

### FAILURE_TYPE

- **Type**: String
- **Description**: A general categorization of any error that’s encountered.

### IS_MANAGED

- **Type**: Boolean
- **Description**: True if the operation is performed on a managed package.

### IS_PUSH

- **Type**: Boolean
- **Description**: True if the package was installed as a result of a push upgrade.

### IS_RELEASED

- **Type**: Boolean
- **Description**: True if the operation is performed on a released package.

### IS_SUCCESSFUL

- **Type**: Boolean
- **Description**: True if the package was successfully installed.

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### OPERATION_TYPE

- **Type**: String
- **Description**: The type of package operation.
- **Possible values**:

  - `INSTALL`
  - `UPGRADE`
  - `EXPORT`
  - `UNINSTALL`
  - `VALIDATE_PACKAGE`
  - `INIT_EXPORT_PKG_CONTROLLER`

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### PACKAGE_NAME

- **Type**: String
- **Description**: The name of the package that’s being installed.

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
- **Description**: The 18-character case-insensitive ID of the URI of the page that’s receiving the request.

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00530000009M943`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `00590000000I1SNIA0`
