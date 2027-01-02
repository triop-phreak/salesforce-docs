---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a6f103519bb113fea4b06f2ecf4a7e336886e1cc345b7c4bd8b41dc085eb7884
title: SalesPlanNodeAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salesplannodeassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplannodeassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fd268d2de36152628360cbb03d58b27a09642f7a1dfe93a096b42dda24cf185
products:
  - Salesforce Platform
---
# SalesPlanNodeAssignment

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssigneeRecordIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update

### AssigneeRecordName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update

### AssignmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Sales Plan Node Assignment.

### SalesPlanNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** SalesPlanNode
- **Relationship type:** masterdetail
- **Refers to:** SalesPlanNode

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SalesPlanNodeAssignmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

