---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2ff39eb13168ccaa27aa8c7012cdaf50796ffd803fcab68a2ac9665d54a43be
title: SalesSubPlan
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salessubplan.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salessubplan.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 06a233499ffe7c321d79461d099288c12afe566260d09b0811a5dc1a7334ea8e
products:
  - Salesforce Platform
---
# SalesSubPlan

Represents a sub-plan within a sales plan, grouping a named subdivision of planning work under a parent sales plan.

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

### Description

- **Type:** string
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** Description providing additional context or notes about the sales sub-plan.

### IntegratedPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the IntegratedPlan record associated with this sales sub-plan. This is a relationship field.
- **Relationship name:** IntegratedPlan
- **Relationship type:** relationship
- **Refers to:** IntegratedPlan

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the sales sub-plan.

### RootSalesPlanNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the SalesPlanNode record that serves as the root node of this sales sub-plan's hierarchy. This is a relationship field.
- **Relationship name:** RootSalesPlanNode
- **Relationship type:** relationship
- **Refers to:** SalesPlanNode

### SalesPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the parent SalesPlan record to which this sub-plan belongs. This is a relationship field.
- **Relationship name:** SalesPlan
- **Relationship type:** masterdetail
- **Refers to:** [SalesPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplan.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Required. Categorizes the sales sub-plan by its designated type, distinguishing between different structural or functional classifications within a sales plan.

