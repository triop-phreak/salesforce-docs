---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9571bcd198d841aaa9247e1f4b10cd7c86f38c64e93745f87b728cd8e441bc57
title: SalesTransaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/object-interfaces/sforce-api-interfaces-salestransaction.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/object-interfaces/sforce-api-interfaces-salestransaction.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b5450b7ce1121b9315d0396729e629754a322bd2a1d9598f87735c2d5c030db
products:
  - Salesforce Platform
---

# SalesTransaction

Defines the business logic for a sales transaction, for example, an order or a cart. This object interface is available in API version 55.0 and later.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules

This object interface is available with Subscription Management and B2B Commerce.

## Fields

### ImplementorType

- **Type**: string
- **Properties**: Default on create, Filter, Group, Restricted picklist, Sort
- **Description**: The object that is implementing this object interface, for example, an Order object.

### TotalAdjustmentAmount

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: The sum of all adjustments applied to the sales transaction, inclusive of quantity, prorated for the duration of the subscription. Includes distributed price adjustment items and price adjustment items applied directly. This is a calculated field equal to the sum of `TotalAdjustmentAmount` on the related sales transaction items.

### TotalAdjustmentDistAmount

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: The sum of the distributed price adjustment items applied to the related sales transaction items, inclusive of quantity, prorated for the duration of the subscription. Does not include price adjustment items that are applied directly. This is a calculated field equal to the sum of `TotalAdjustmentDistAmount` on the related sales transaction items.

### TotalAmount

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: The final price of the sales transaction, after all adjustments, inclusive of quantity, prorated for the duration of the subscription. This is a calculated field equal to the sum of `TotalPrice` on the related sales transaction items.

### TotalListAmount

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: The sum of the list price of the related sales transaction items, inclusive of quantity, prorated for the duration of the subscription. This is a calculated field equal to the sum of `ListPriceTotal` on the related sales transaction items.

### TotalProductAmount

- **Type**: currency
- **Properties**: Filter, Nillable, Sort
- **Description**: The total price of all related sales transaction items of type `Product`, before price adjustments, inclusive of quantity, prorated for the duration of the subscription. This is a calculated field equal to the sum of `TotalLineAmount` on the related sales transaction items of type `Product`.
