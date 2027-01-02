---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef5447d10f552b407483fd5787c39f056e24de2a033790bef253d07a009f2df9
title: WorkGoalLink
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/retired-objects/object-workgoallink.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-workgoallink.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d7ffa070c37a8b7cf29b538e2b1b327d3b73f2d9c88718373af6681f158925f
products:
  - Salesforce Platform
---

# WorkGoalLink

Represents the relationship between two goals (many-to-many relationship). This object has been deprecated as of API version 35.0. Use the [GoalLink](https://developer.salesforce.com/docs/platform/object-reference/references/retired-objects/object-goallink.md) object to query information about the relationship between two WDC goals.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Whether the WorkGoalLink is active (`true`) or not (`false`)

### LinkType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The type of link

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The auto-generated name of the goal link

### SourceGoalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the source WorkGoal object

### TargetGoalId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: The ID of the target WorkGoal object
