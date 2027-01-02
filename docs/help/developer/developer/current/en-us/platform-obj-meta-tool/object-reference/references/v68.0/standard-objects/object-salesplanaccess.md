---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c965b5e35154c7f82a722d66137e3e885b3897545229cd1d260eb54e128bc3a4
title: SalesPlanAccess
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salesplanaccess.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplanaccess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f7275fe59d3500fde9c61c61ff31aa0a7fc8a24ffa3f4b01ec362a2b81acd2d
products:
  - Salesforce Platform
---
# SalesPlanAccess

Represents the access level granted to an assignee for a sales plan, sales plan node, or sales sub-plan record, linking the assignee to the specific plan or plan component with a defined level of access.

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

### AccessLevel

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Required. Categorizes the level of access granted to the assignee for the associated sales plan or sub-plan record.

### AssigneeRecordReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the User or Group record to which access is being granted. This is a polymorphic relationship field.
- **Relationship name:** AssigneeRecordReference
- **Relationship type:** polymorphic
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html), [Group](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-group.html)

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Required. The name of the Sales Plan Access.

### SalesPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Required. ID of the parent SalesPlan record to which this access record belongs. This is a relationship field.
- **Relationship name:** SalesPlan
- **Relationship type:** masterdetail
- **Refers to:** [SalesPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salesplan.html)

### SalesPlanNodeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the SalesPlanNode record associated with this access entry. This is a relationship field.
- **Relationship name:** SalesPlanNode
- **Relationship type:** relationship
- **Refers to:** SalesPlanNode

### SalesSubPlanId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** ID of the SalesSubPlan record to which this access entry applies. This is a relationship field.
- **Relationship name:** SalesSubPlan
- **Relationship type:** relationship
- **Refers to:** [SalesSubPlan](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salessubplan.html)

