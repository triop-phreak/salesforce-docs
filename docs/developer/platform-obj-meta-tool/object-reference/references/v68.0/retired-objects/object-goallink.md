---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 814fa8a0826d7ce13548a34822810f16a2a0ffcce467cffe23554dfd03f7da5c
title: GoalLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/retired-objects/object-goallink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-goallink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8da7258e0239636d1236cd7ed1383328ff209aa3a6ea8214986143814b040d0
products:
  - Salesforce Platform
---

# GoalLink

Represents the relationship between two goals. This is a many-to-many relationship, meaning that each goal can link to many other goals.

**important:** The original WDC (legacy Work.com) feature is retired. This object remains in the API but is unavailable to most orgs. For more information, see [Phased WDC (legacy Work.com) Feature Retirement](https://help.salesforce.com/s/articleView?id=000356306&type=1).

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, Sort
- **Description**: The auto-generated name of the goal link.

### ParentGoalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the parent goal.

### SubgoalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the subgoal.
