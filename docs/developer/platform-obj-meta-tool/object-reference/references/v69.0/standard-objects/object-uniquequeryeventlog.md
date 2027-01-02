---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4519190732ee7bf29c8b9e74c2c6618cdef7a3f2ebf438f6075083f2986a0d3e
title: UniqueQueryEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-uniquequeryeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-uniquequeryeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08c6216ccfda692ff81d3c9e10954956a12531c78799825ed0549e976444d727
products:
  - Salesforce Platform
---
# UniqueQueryEventLog

Unique Query events capture specific search queries (SOQL), filter IDs, and report IDs that are processed, along with the underlying database queries (SQL).

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### BotIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the bot.

### BotSessionIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The bot session ID.

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.

### PlannerIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the agent planner.

### QueryIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The text of the SOQL query run or the Id of the report or list view run.

### QueryType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The input type to the optimizer that was translated.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.

### SqlIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique identifier generated for the database query. This is the SQL ID in the event log file (ELF).

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp at which the log event was generated.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 68.0
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

