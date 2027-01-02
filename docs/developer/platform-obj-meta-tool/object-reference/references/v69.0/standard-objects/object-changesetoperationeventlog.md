---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5be1d57ad321421bb96e53d6e3f3af4b270cbf016c2149d9c5eba1091e6e1979
title: ChangeSetOperationEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-changesetoperationeventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-changesetoperationeventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9dbe90b7ac67d37d157d3eab9c8d55e509ce37332b8df0037c12daa385aca9f9
products:
  - Salesforce Platform
---

# ChangeSetOperationEventLog

Change Set Operation events contain information from change set migrations.

## Version

Introduced in API version 65.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### ChangeSetName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the change set.

### ClientIp

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The IP address of the client that’s using Salesforce services. A Salesforce internal IP (such as a login from AppExchange) is shown as “Salesforce.com IP”.

### CpuTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The CPU time in milliseconds used to complete the request. This field indicates the amount of activity taking place in the app server layer.

### LoginKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The string that ties together all events in a given user’s login session. It starts with a login event and ends with either a logout event or the user session expiring.

### OperationType

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The operation that’s being performed.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID.

### RunTime

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The amount of time that the request took in milliseconds.

### SessionKey

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The user’s unique session ID. You can use this value to identify all user events within a session. When a user logs out and logs in again, a new session is started.

### TargetOrganizationIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** ID of the organization that’s receiving the change set.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Timestamp at which the log event was generated.

### Uri

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** URI of the page receiving the request.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API. For example: `00530000009M943`.

