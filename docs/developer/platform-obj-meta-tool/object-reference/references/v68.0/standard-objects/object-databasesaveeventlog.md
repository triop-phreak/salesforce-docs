---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67ff7779e516153d4ae2d1c0973dcbed7b9f5f8a98a10e4d07ae3817570980ad
title: DatabaseSaveEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-databasesaveeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-databasesaveeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f76ba234e673e5180b72de0d6e49b56abf639c2f55885f05a1fad50c0835994d
products:
  - Salesforce Platform
---
# DatabaseSaveEventLog

Database Save events track when records are created,updated, or deleted

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

## Version

Introduced in API version 64.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### DmlType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of DML operation.

### FirstObjectIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Only the first object ID is logged upon an update. During record updates, the ID of that specific row is logged. When multiple rows are updated, only a single ID is logged.

### KeyPrefix

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The key prefix of the entity type that was saved

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. The session starts with a login event and ends with either a logout event or the user session expiring. For example, `lUqjLPQTWRdvRG4`.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same RequestIdentifier.

### RowCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Total number of records in the result set.

### SampleFactor

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** Rate at which entities are logged. If the sample factor is 1 that means every entity saved was logged. If it is 100 that means that 1/100 logs.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example, 2020-01-20T19:12:26.965Z.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API.

