---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5fdc3dcf767d54c6364a39a02013a204497f281ec317c6cb0300180ff4906334
title: OrderItemSummaryRelationship
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-orderitemsummaryrelationship.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummaryrelationship.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8265d61558df8d2e5bf5c592012382f5a7ebd127be89a7ca6a448f0a68ccd33e
products:
  - Salesforce Platform
---
# OrderItemSummaryRelationship

Junction object used to track how an original order summary (created before any exchanges have occurred) relates to other order summary objects in a chain of exchange orders. This object is available in API version 60.0 and later. An exchange order is an OrderSummary object whose SourceProcess property is set to Exchange. An original order summary can have an exchange order, which in turn can have yet another exchange order, and so on. The OrderSummaryRelationship object maintains this relationship between OrderSummary objects.

## Version

Introduced in API version 62.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AssociatedOrderItemInventory

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** Controls whether the inventory of the associated order item is included in the inventory of the main order item.
- **Possible values:**
  - **IncludedInMainInventory** — IncludedInMainInventory — Included in Main Inventory
  - **NotIncludedInMainInventory** — NotIncludedInMainInventory — Not Included in Main Inventory

### AssociatedOrderItemSumPricing

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** An enum that describes how the related order item summary is priced relative to the primary order item summary.
- **Possible values:**
  - **IncludedInBundlePrice** — IncludedInBundlePrice — Included in Bundle Price
  - **NotIncludedInBundlePrice** — NotIncludedInBundlePrice — Not Included in Bundle Price

### AssociatedOrderItemSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The related order item summary of this order item summary relationship. For bundle relationships, this denotes the ID of the child order item summary.

This field is a relationship field.
- **Relationship name:** AssociatedOrderItemSummary
- **Relationship type:** relationship
- **Refers to:** [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html)

### AssociatedOrderItemSummaryRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The role of the associated order item summary of this relationship.
- **Possible values:**
  - **AddOnComponent** — AddOnComponent — Addon Component
  - **BundleComponent** — BundleComponent — Bundle Component
  - **ClassificationComponent** — ClassificationComponent — Product Classification Component
  - **SetComponent** — SetComponent — Set Component

### AssociatedQuanScaleMethod

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description:** An enum that describes how to scale the quantity of the associated order item summary relative to the main order item summary.

The default value is `Proportional`.
- **Possible values:**
  - **Constant** — Constant
  - **Proportional** — Proportional (default)
- **Default value:** Proportional

### MainOrderItemSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The primary order item summary ID of this order item summary relationship.

This field is a relationship field.
- **Relationship name:** MainOrderItemSummary
- **Relationship type:** masterdetail
- **Refers to:** [OrderItemSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemsummary.html)

### MainOrderItemSummaryRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The role of the primary order item summary of this relationship.
- **Possible values:**
  - **AddOn** — AddOn — Addon Parent
  - **Bundle** — Bundle — Bundle Parent
  - **Set** — Set — Set Parent

### MainOrderSummaryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the main order item summary.

This field is a relationship field.
- **Relationship name:** MainOrderSummary
- **Relationship type:** relationship
- **Refers to:** [OrderSummary](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ordersummary.html)

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the relationship.

### OrderItemRelationshipId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The order summary ID of the order item summary.

This field is a relationship field.
- **Relationship name:** OrderItemRelationship
- **Relationship type:** relationship
- **Refers to:** [OrderItemRelationship](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-orderitemrelationship.html)

### ProductRelatedComponentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The lookup ID from the product related component.

This field is a relationship field.
- **Relationship name:** ProductRelatedComponent
- **Relationship type:** relationship
- **Refers to:** [ProductRelatedComponent](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelatedcomponent.html)

### ProductRelationshipTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The lookup from the product relationship type.

This field is a relationship field.
- **Relationship name:** ProductRelationshipType
- **Relationship type:** relationship
- **Refers to:** [ProductRelationshipType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelationshiptype.html)

