---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 331b194d4a857f7f478a750b5668cb68f121808dc3dc67a0049b1b1d0ed5224a
title: SalesPlanAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salesplanaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplanaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2919e7085cc877d87a955ad37f08152d58c927e113ae47c57add3e4a97952d2b
products:
  - Salesforce Platform
---
# SalesPlanAccess

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort

### AssigneeRecordReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** AssigneeRecordReference
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Sales Plan Access.

### SalesPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** SalesPlan
- **Relationship type:** masterdetail
- **Refers to:** [SalesPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplan.html)

### SalesPlanNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** SalesPlanNode
- **Relationship type:** relationship
- **Refers to:** SalesPlanNode

### SalesSubPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Relationship name:** SalesSubPlan
- **Relationship type:** relationship
- **Refers to:** [SalesSubPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salessubplan.html)

