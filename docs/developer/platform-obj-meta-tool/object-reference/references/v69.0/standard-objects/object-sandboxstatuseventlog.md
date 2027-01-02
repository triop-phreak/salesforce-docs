---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c5cc820c9fccacb4a659d89c7fed6357b9513a3d3238fd83bd29d17ac5feee3
title: SandboxStatusEventLog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-sandboxstatuseventlog.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-sandboxstatuseventlog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9f28d1f43fe78ef1cef07f1c068d79fafd17190419b5f9b7ebe4deecaaba0bd9
products:
  - Salesforce Platform
---
# SandboxStatusEventLog

SandboxStatusEventLog stores details about Sandbox copies.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `query()`

## Special Access Rules
- To access this object, you must have the View Event Log Object Data user permission.

## Fields

### CurrentSandboxOrganizationIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the current sandbox organization.

### PendingSandboxOrganizationIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the target sandbox org.

### RequestIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The unique ID of a single transaction. A transaction can contain one or more events. Each event in a given transaction has the same REQUEST_ID. For example: 3nWgxWbDKWWDIk0FKfF5DV.

### SandboxOrganizationIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the target sandbox org.

### Status

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The status of the sandbox copy.

### Timestamp

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** The access time of Salesforce services in GMT. For example: 20130715233322.670.

### UserIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The 15-character ID of the user who’s using Salesforce services through the UI or the API. For example: 00530000009M943YAS

.

