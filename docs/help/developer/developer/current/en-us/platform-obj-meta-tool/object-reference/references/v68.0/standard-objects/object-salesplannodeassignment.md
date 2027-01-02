---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dabf86f8f6973e748b399afb306fababa6a1c53bcbd14f4c630efcc3f92b8632
title: SalesPlanNodeAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salesplannodeassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplannodeassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 77d73f38e5a177055c999e73b4ba7da9b4bc377d2461ea21e3009f0f9d494007
products:
  - Salesforce Platform
---
# SalesPlanNodeAssignment

Represents an assignment that links a record (such as a user or territory) to a node within a sales plan, capturing the assignee's record identifier, name, and assignment type.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- This object is available when at least one of these requirements is met:

- Sales Planning must be enabled for the org.
- Sales Planning: Pilot access must be enabled for the org.

## Fields

### AssigneeRecordIdentifier

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. Unique identifier of the record assigned to the sales plan node.

### AssigneeRecordName

- **Type:** string
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** Required. Display name of the record assigned to the sales plan node.

### AssignmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Categorizes the nature of the assignment, indicating how or in what capacity the assignee is associated with the sales plan node.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the Sales Plan Node Assignment.

### SalesPlanNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the SalesPlanNode record to which this assignment belongs. This is a relationship field.
- **Relationship name:** SalesPlanNode
- **Relationship type:** masterdetail
- **Refers to:** SalesPlanNode

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SalesPlanNodeAssignmentHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

