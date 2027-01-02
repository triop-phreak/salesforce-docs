---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2067a5b3c4106aed26e29573ed04cbfeafab8aa233885a795a98bf54dbc259ab
title: Unique Query Event Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/eventlogfile-event-types/object-eventlogfile-unique-query-event-elf.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/eventlogfile-supported-event-types/object-eventlogfile-unique-query-event-elf.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e0666df1dfab300ab7002fc62bc76160891f3555d7663cc36aecd2099f7beeee
products:
  - Salesforce Platform
---

# Unique Query Event Type

Unique Query events capture specific search queries (SOQL), filter IDs, and report IDs that are processed, along with the underlying database queries (SQL). This event type is available in API versions 64.0 and later.

For details about event monitoring, see the [Trailhead Event Monitoring module](https://trailhead.salesforce.com/en/modules/event_monitoring/units/event_monitoring_intro) or [REST API Developer’s Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/using_resources_event_log_files.htm).

## Fields

### BOT_IDENTIFIER

- **Type**: String
- **Description**: The ID of the bot.

### BOT_SESSION_IDENTIFIER

- **Type**: String
- **Description**: The bot session ID.

### LOGIN_KEY

- **Type**: String
- **Description**: The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.
- **Example**: `GeJCsym5eyvtEK2I`

### ORGANIZATION_ID

- **Type**: Id
- **Description**: The 15-character ID of the organization.
- **Example**: `00D000000000123`

### PLANNER_IDENTIFIER

- **Type**: String
- **Description**: The ID of the agent planner.

### QUERY_IDENTIFIER

- **Type**: String
- **Description**: The text of the SOQL query run or the Id of the report or list view run.

### QUERY_TYPE

- **Type**: String
- **Description**: The input type to the optimizer that was translated.
- **Possible values**:

  - `soql`
  - `filter`
  - `report`

### SESSION_KEY

- **Type**: String
- **Description**: The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.
- **Example**: `d7DEq/ANa7nNZZVD`

### SQL_ID

- **Type**: String
- **Description**: The unique identifier generated for the database query.
