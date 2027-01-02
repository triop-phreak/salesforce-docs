---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9fae0cdc7e7b232c184d4a183d5a5592b18e4383b2d7d82b735b897334119487
title: CartTax
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-carttax.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-carttax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5edb3aa67e2ed5f6e411fd80dc0d4a93d824cbacb764ca4e1d5c02655749a5e0
products:
  - Salesforce Platform
---

# CartTax

Represents taxes for a line item in a `WebCart` that’s active in a store built with B2B Commerce or D2C Commerce.

## Version

Introduced in API version 48.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The CartTax object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### AdjustmentTargetType

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Introduced:** API version 52.0
- **Description:** Target for the price adjustment (the cart itself or individual items).
- **Possible values:**
  - **Cart** — Cart
  - **Item** — Item

### Amount

- **Type:** currency
- **Properties:** Create, Filter, Sort, Update
- **Description:** Calculated tax amount.

### CartId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the `WebCart` being taxed.
- **Relationship name:** Cart
- **Relationship type:** relationship
- **Refers to:** [WebCart](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-webcart.html)

### CartItemId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of a cart item being taxed.
- **Relationship name:** CartItem
- **Relationship type:** masterdetail
- **Refers to:** [CartItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartitem.html)

### CartItemPriceAdjustmentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 52.0
- **Description:** The ID of a price adjustment for a cart item being taxed. (This field is available in API version 52.0 and later.)
- **Relationship name:** CartItemPriceAdjustment
- **Relationship type:** relationship
- **Refers to:** [CartItemPriceAdjustment](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-cartitempriceadjustment.html)

### Description

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Description:** A description of the tax. Enter up to 2000 characters.

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** The name of this `CartTax` record. `Name` can be up to 255 characters.

### TaxCalculationDate

- **Type:** date
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The date this tax was calculated.

### TaxRate

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The applied tax rate for this line of tax.

### TaxType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of tax for this line of tax.
- **Possible values:**
  - **Actual** — Actual
  - **Estimated** — Estimated

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [CartTaxChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 58.0.

