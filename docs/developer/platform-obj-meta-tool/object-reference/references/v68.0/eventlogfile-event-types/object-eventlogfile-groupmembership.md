---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c41b31b268b6f060e90b3513e518473a367d38357efaf3afe1aac6f1a2871c24
title: Group Membership Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-groupmembership.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-groupmembership.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f30e2f729dd52e2531ecbea34c232b2e256eb7ef57b0b39774e481368cbdc98e
products:
  - Salesforce Platform
---

# Group Membership Event Type

Group Membership events capture details about changes to public group and queue membership, such as when members are added to or removed from the public group or queue.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### CLIENT_IP

- **Type**: String
- **Description**: The IP address of the client that’s using Salesforce services.
- **Example**: `96.43.144.26`

### CPU_TIME

- **Type**: Number
- **Description**: The CPU time in milliseconds used to complete the request. This field indicates the amount of activity that took place in the app server layer.

### EVENT_TYPE

- **Type**: String
- **Description**: The type of event. The value is always `GroupMembership`.

### GROUP_ID

- **Type**: Id
- **Description**: ID of the group whose membership changed.
- **Example**: `00GXXXXXXXXXXXX`

### GROUP_TYPE

- **Type**: String
- **Description**: The type of group. Valid values are:

  - `R` - Public group
  - `Q` - Queue

- **Example**: `R`

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### MEMBER_ID

- **Type**: Id
- **Description**: The ID of the member added to or removed from the group. Public groups can contain individual users, other groups, or users in a specified role or territory. Queues can contain individual users, roles, public groups, territories, connections, or partner users.
- **Example**: `005XXXXXXXXXXXX` or `00GXXXXXXXXXXXX`

### OPERATION

- **Type**: String
- **Description**: The operation that occurred, such as a member being added to or removed from a group. Valid values are:

  - `AddedGroupMember`
  - `DeletedGroupMember`

- **Example**: `DeletedGroupMember`

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00DXXXXXXXXXXXX`

### REQUEST_ID

- **Type**: String
- **Description**: The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same `REQUEST_ID`.
- **Example**: `3nWgxWbDKWWDIk0FKfF5DV`

### RUN_TIME

- **Type**: Number
- **Description**: The amount of time that the request took in milliseconds.
- **Example**: 115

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

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the URI of the page that’s receiving the request.
- **Example**: `005XXXXXXXXXYAY`

### USER_ID

- **Type**: Id
- **Description**: The 15-character ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `005XXXXXXXXXXXX`

### USER_ID_DERIVED

- **Type**: Id
- **Description**: The 18-character case-insensitive ID of the user who’s using Salesforce services through the UI or the API.
- **Example**: `005XXXXXXXXXXXXIA0`
