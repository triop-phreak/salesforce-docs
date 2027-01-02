---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d4c4af11ade26474345db8935adf63be3fd5245ace6d6191325745c744eae8f5
title: SalesTrxnItemRelationShape
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-salestrxnitemrelationshape.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salestrxnitemrelationshape.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9874833d7607057d7a8ff7422aee0f1c5b3fbd7d510972d9c3dd717027519c9a
products:
  - Salesforce Platform
---
# SalesTrxnItemRelationShape

Describes the relationship between sales transaction shape items; for example, a bundle or set.

## Version

Introduced in API version 57.0.

## Supported Calls

`create()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available with Subscription Management, B2B Commerce, or B2C Commerce.

## Fields

### AssocSalesTrxnItemShapeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the associated sales transaction shape item.

This field is a relationship field. In a bundle relationship, this sales transaction shape item is the bundle component.
- **Relationship name:** AssocSalesTrxnItemShape
- **Relationship type:** relationship
- **Refers to:** [SalesTransactionItemShape](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salestransactionitemshape.html)

### AssocSalesTrxnItemShapeRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Describes the position of the associated sales transaction shape item in the relationship.
- **Possible values:**
  - **BundleComponent** — The associated sales transaction shape item is part of a bundle.
  - **SetComponent** — The associated sales transaction shape item is part of a set.

### AssociatedItemShapePricing

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Describes how the associated sales transaction shape item is priced, relative to the main sales transaction shape item.
- **Possible values:**
  - **IncludedInBundlePrice** — The associated sales transaction shape item’s cost is $0 because it’s included in the bundle’s price.
  - **NotIncludedInBundlePrice** — The associated sales transaction shape item has a cost because it’s not included in the bundle’s price.

### MainSalesTrxnItemShapeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the main sales transaction shape item.

This field is a relationship field. In a bundle relationship, this sales transaction shape item is the bundle parent.
- **Relationship name:** MainSalesTrxnItemShape
- **Relationship type:** relationship
- **Refers to:** [SalesTransactionItemShape](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salestransactionitemshape.html)

### MainSalesTrxnItemShapeRole

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the position of the main sales transaction shape item in the relationship.
- **Possible values:**
  - **AddOnComponent** — The main sales transaction shape item is an add on component. Available in API version 58.0 and later.
  - **Bundle** — The main sales transaction shape item is the bundle parent.
  - **Set** — The main sales transaction shape item is the set parent.

### ProductRelationshipTypeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the record that describes the relationship between the main and associated sales transaction shape items.

This field is a relationship field.
- **Relationship name:** ProductRelationshipType
- **Relationship type:** relationship
- **Refers to:** [ProductRelationshipType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productrelationshiptype.html)

### QuantityScaleMethod

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** How to scale the quantity of the associated sales transaction shape item, relative to the main sales transaction shape item. The value is informative; the system doesn’t check whether the scaled quantities are correct. If this field has a non-null value, you can't edit the associated sales transaction shape item’s quantity.
- **Possible values:**
  - **Constant** — The associated sales transaction’s item quantity remains the same in relation to the main sales transaction shape item’s quantity. For example, let’s say that the main sales transaction shape item has a quantity of one and the associated sales transaction shape item has a quantity of one. If you increase the quantity of the main sales transaction shape item to two, the associated sales transaction shape item’s quantity remains at one.
  - **Proportional** (default) — The associated sales transaction’s item quantity increases or decreases based on the main sales transaction shape item’s quantity. For example, let’s say that the main sales transaction shape item has a quantity of one and the associated sales transaction shape item has a quantity of two. If you increase the quantity of the main order item to two, the associated order item’s quantity increases to four.
- **Default value:** Proportional

### SalesTransactionShapeId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The ID of the related sales transaction shape.

This field is a relationship field.
- **Relationship name:** SalesTransactionShape
- **Relationship type:** relationship
- **Refers to:** [SalesTransactionShape](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salestransactionshape.html)

### SalesTrxnItemRelationShapeName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** Name of the relationship of the sales transaction shape item.

