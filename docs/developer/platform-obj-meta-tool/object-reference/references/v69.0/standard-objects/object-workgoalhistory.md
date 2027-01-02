---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e4c271052997a1fb24f32fbab2d148a02a0d42d5007e15b275527f75f533d9a6
title: WorkGoalHistory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-workgoalhistory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-workgoalhistory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41d9c2fc9a47c11c3df5433530fd03ea12513d9cc6d26eb5bd6d34ace49456ee
products:
  - Salesforce Platform
---

# WorkGoalHistory

Represents the history of changes to the values in the fields of a WorkGoal. Access is read-only.

**note:** The original WDC feature is unavailable as of Spring '22. This object isn't available as of API version 54.0. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

## Version

This object has been deprecated as of API version 35.0. Use the GoalHistory object to query historical information for WDC goals.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Fields

### Field

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** The name of the field that was changed.

### NewValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The new value of the field that was changed.

### OldValue

- **Type:** anyType
- **Properties:** Nillable, Sort
- **Description:** The latest value of the field before it was changed.

### WorkGoalId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** ID of the Goal. Label is Goal ID.
- **Relationship name:** WorkGoal
- **Relationship type:** relationship

