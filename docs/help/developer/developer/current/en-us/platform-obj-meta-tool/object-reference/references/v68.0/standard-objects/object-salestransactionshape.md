---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6693bae8098aac42ebe09b49ad5d0d893d7a353cb4eb4743fbe0d8f370fa695d
title: SalesTransactionShape
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-salestransactionshape.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-salestransactionshape.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc7679cc69209b084a72971afa79b49bfe4daffeea9fc2ec75df6a6486472eaf
products:
  - Salesforce Platform
---
# SalesTransactionShape

Defines the business logic for a sales transaction; for example, an order, a quote, or a cart. 

This object is visible in Object Manager for customization; for example, you can create custom fields for this object.

## Version

Introduced in API version 57.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- This object is available with Subscription Management, B2B Commerce, or B2C Commerce.

## Fields

### AccountId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort
- **Description:** The unique identifier for the account associated with this sales transaction shape. This field is available when OrgPermissions or Platform is enabled.

This field is a relationship field.
- **Relationship name:** Account
- **Relationship type:** relationship
- **Refers to:** [Account](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html)

### SalesTransactionShapeName

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort
- **Description:** The name of the sales transaction shape. For example, Quote.

### TotalAdjustmentAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The sum of all adjustments applied to the sales transaction shape, inclusive of quantity, prorated for the duration of the subscription. Includes distributed price adjustment items and price adjustment items applied directly. This calculated field is equal to the sum of `TotalAdjustmentAmount` on the related sales transaction shape items.

### TotalAdjustmentDistAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The sum of the distributed price adjustment items applied to the related sales transaction shape items, inclusive of quantity, prorated for the duration of the subscription. Does not include price adjustment items that are applied directly. This calculated field is equal to the sum of `TotalAdjustmentDistAmount` on the related sales transaction shape items.

### TotalAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The final price of the sales transaction shape, after all adjustments, inclusive of quantity, prorated for the duration of the subscription. This calculated field equal to the sum of `TotalPrice` on the related sales transaction shape items.

### TotalListAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The sum of the list price of the related sales transaction shape items, inclusive of quantity, prorated for the duration of the subscription. This calculated field is equal to the sum of `ListPriceTotal` on the related sales transaction shape items.

### TotalProductAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort
- **Description:** The total price of all related sales transaction shape items of type Product, before price adjustments, inclusive of quantity, prorated for the duration of the subscription. This calculated field is equal to the sum of `TotalLineAmount` on the related sales transaction shape items of type Product.

