---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c29dfcb745e33fe96d18778fff1146bb7f1555cb22ac7f6fa8a7fbf8a2c90f2
title: InsufficientAccessEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-insufficientaccesseventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-insufficientaccesseventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3fd5cd6f9a53842a99fb21971138aa3f2b61ea40a87b6cb3df9bbe3cc8494ed
products:
  - Salesforce Platform
---
# InsufficientAccessEventLog

Insufficient Access event logs contain details about errors relating to insufficient account, case, contact, and opportunity record access.

These insufficient access error scenarios are logged:

- The user can’t share a case, contact, or opportunity because the user doesn’t have permission to share the parent account or the recipient of the share doesn’t currently have read access to the parent account.
- The user can’t change ownership of a case, contact, or opportunity because the user doesn’t have permission to share the parent account or the new owner doesn’t currently have read access to the parent account.
- The user can’t change the parent account of a case, contact, or opportunity because the user doesn’t have permission to share the new parent account or the owner of the case, contact, or opportunity doesn’t have read access to the new parent account.

Insufficient access errors resulting from bulk operations involving two or more records aren’t logged.

**note:** This object stores event data that's queryable from platform APIs. For event data stored in event log files, see [EventLogFile](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-eventlogfile.md).

**note:** The Insufficient Access event type is disabled by default. You can enable this event type for a period of 24 hours by contacting Salesforce Customer Support.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### AccessError

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The type of insufficient access error that the user received. Valid values are:

- `DATA_NOT_AVAILABLE`—The record is no longer accessible. For example, a record was deleted and moved to the Recycle Bin.
- `INVALID_TYPE`—The record type doesn’t exist.
- `NO_ACCESS`—The user doesn’t have the required access level to complete the attempted action on the record.

### ActualLoggedInUserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user who initiated the action that caused the insufficient access error. For example, a user attempts to transfer ownership of a record to a teammate, but the operation fails because the teammate doesn’t have the required access.

### ErrorDescription

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Description of the insufficient access error that the user received.

### ObjectType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The object for which the user received the insufficient access error.

### RecordIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the record that the user doesn’t have access to.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events.

### RequestedAccessLevel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The access level required by the user’s attempted action on the record. Valid values are:

- `DELETE`
- `FULL`
- `READ`
- `TRANSFER`
- `WRITE`

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the user for whom the insufficient access error occurred, either when the user couldn’t access a record, the user couldn’t complete an operation, or the user was the intended recipient of a record transfer that failed because the user didn’t have the required access.

