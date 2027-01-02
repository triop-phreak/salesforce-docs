---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7128c3203c9aaaf3e4e319107210558bd1df5e52687b90eed8cda8bdcd21673a
title: TaskStatus
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-taskstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taskstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4cdc6a91d35f6d713c14a9fc668ea51e60e3ad13c6157b7e7880ded94eb6ac6f
products:
  - Salesforce Platform
---
# TaskStatus

Represents the status of a task, such as Not Started, Completed, or Closed.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 3.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Introduced:** API version 36.0
- **Description:** Uniquely identifies a picklist value so it can be retrieved without using an ID or master label.

### IsClosed

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this task status value represents a closed task (`true`) or not (`false`). Multiple task status values can represent a closed task.
- **Default value:** false

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the status is the default task status value (`true`) or not (`false`) in the picklist.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Master label for this task status value. This display value is the internal label that doesn’t get translated. Limit: 255 characters.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number used to sort this value in the task status picklist. These numbers aren’t guaranteed to be sequential, as some previous task status values might have been deleted.

## Usage

This object represents a value in the task status picklist. The task status picklist provides additional information about the status of a task , such as whether a given status value represents an open or closed task. Your client application can query this object to retrieve the set of values in the task status picklist, and then use that information while processing task records to determine more information about a given task. For example, the application could test whether a given task is open or closed based on the task `Status` value and the value of the `IsClosed` property in the associated TaskStatus record.

