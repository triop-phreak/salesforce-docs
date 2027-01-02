---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36dd4602d08d4e6490d82e6b293ee5762a3305a6e99da167ebcd01e1234999dc
title: SalesSubPlanNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salessubplannode.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salessubplannode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a1a6a0062954e18b0f10cdeb9f709c5ef689237122726cf6034dd300dad4f55
products:
  - Salesforce Platform
---
# SalesSubPlanNode

## Version

Introduced in API version 68.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of the Sales Sub Plan Node.

### PrimaryNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Relationship name:** PrimaryNode
- **Relationship type:** relationship
- **Refers to:** SalesPlanNode

### SalesSubPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Relationship name:** SalesSubPlan
- **Relationship type:** masterdetail
- **Refers to:** [SalesSubPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salessubplan.html)

### SecondaryNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** SecondaryNode
- **Relationship type:** relationship
- **Refers to:** SalesPlanNode

### Status

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

### StatusNotes

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update

### TertiaryNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Relationship name:** TertiaryNode
- **Relationship type:** relationship
- **Refers to:** SalesPlanNode

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [SalesSubPlanNodeHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

