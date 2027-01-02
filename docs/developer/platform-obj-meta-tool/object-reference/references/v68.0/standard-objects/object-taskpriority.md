---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: adf59ff72d14b3d2551da68bab5bd9dfc3fb2f7f979574a3b67ec5ac706be09c
title: TaskPriority
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-taskpriority.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-taskpriority.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ec17b4acea44fdc975758d8c9721e4db1fab37f556573783a6e3647d6b452a8
products:
  - Salesforce Platform
---
# TaskPriority

Represents the importance or urgency of a task, such as High, Normal, or Low.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 3.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Customer and Partner Portal users can’t access this object.

## Fields

### ApiName

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Introduced:** API version 36.0
- **Description:** Uniquely identifies a picklist value so it can be retrieved without using an ID or master label.

### IsDefault

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the status is the default task priority value (`true`) or not (`false`) in the picklist. Only one value in the picklist can be the default value.
- **Default value:** false

### IsHighPriority

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether this task priority value represents a high priority task (`true`) or not (`false`). Multiple task priority values can represent a high-priority task.
- **Default value:** false

### MasterLabel

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Master label for this task priority value. This display value is the internal label that doesn’t get translated. Limit: 255 characters.

### SortOrder

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Number used to sort this value in the task priority picklist. These numbers aren’t guaranteed to be sequential, as some previous task priority values might have been deleted.

## Usage

This object represents a value in the task priority picklist. The task priority picklist provides additional information about the importance of a task , such as whether a given priority value represents a high priority. Your client application can query on this object to retrieve the set of values in the task priority picklist, and then use that information while processing task objects to determine more information about a given task. For example, the application could test whether a given task is high priority based on its `Priority` value and the value of the `IsHighPriority` field in the associated TaskPriority object.

