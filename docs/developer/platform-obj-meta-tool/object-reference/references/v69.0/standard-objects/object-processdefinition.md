---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 91030f88f62c043794cd20e92e6ab3c195f0b3ab5b670992810cfeb833d6b6fa
title: ProcessDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-processdefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-processdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ccf81e3ef0348ad96498414edc1d392ca5f052727ebde3147badf467440f9d2
products:
  - Salesforce Platform
---
# ProcessDefinition

Represents the definition of a single approval process.

## Version

Introduced in API version 8.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`, `search()`

## Fields

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** A description of this process, with a maximum of 3,000 characters.

### DeveloperName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The unique process name, used internally.

### LockType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of lock applied to the record being approved. When a record is in the approval process, it’s always locked, and only an administrator can edit it. However, the currently assigned approver can also be allowed to edit the record.

- Total
- Admin
- Owner
- Workitem
- Node
- none

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The external name of the process; the name seen by users.

### State

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort, Update
- **Description:** The current state of this process.

- Active
- Inactive
- Obsolete

### TableEnumOrId

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Specifies the object associated with the approval process, such as Account or Contact.

### Type

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort
- **Description:** The type of this process.

- Approval Process—Used to control the action taken for a record.
- State-based Process—Used internally to track various control processes, such as for developing Salesforce Knowledge articles.

## Usage

Use this object to read the description of an approval process. The definition is read-only.

