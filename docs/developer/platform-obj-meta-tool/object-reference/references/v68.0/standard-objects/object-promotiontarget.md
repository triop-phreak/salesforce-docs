---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0188b6d0dd4a5bdca6c4cba4f469ccd803243d9c290da4610fb2085e5bde59b8
title: PromotionTarget
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-promotiontarget.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontarget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1973dda20ca54ec3cc2229429c16514374c66b9d2fe0aae21ee1e20d9bdec25f
products:
  - Salesforce Platform
---
# PromotionTarget

Represents the product, product category, or order that you want to target with your promotion in a B2B Store or D2C store.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The PromotionTarget object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### AdjustmentAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 54.0
- **Description:** The promotion discount is expressed as an amount, not as a percentage.

### AdjustmentPercent

- **Type:** percent
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The percentage discount of the promotion. Valid values include numbers from 1 through 100.

### AdjustmentType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of adjustment discount applied to the product or group of products.
- **Possible values:**
  - **FixedAmountOffLineItemTotal** — FixedAmountOffLineItemTotal — Fixed amount off the total of all line items.
  - **FixedAmountOffTransaction** — FixedAmountOffTransaction — Fixed amount off the entire transaction. This value is available in API version 56.0 and later.
  - **FixedAmountOffUnitPrice** — FixedAmountOffUnitPrice — Fixed amount off the unit price.
  - **FixedPrice** — FixedPrice — Fixed price for a product. This value is available in API version 56.0 and later.
  - **TotalFixedPrice** — TotalFixedPrice — Fixed price for a set number of products. Requires a quantity limit. This value is available in API version 56.0 and later.
  - **PercentageDiscount** — PercentageDiscount — Percentage discount.
  - **BonusProduct** — BonusProduct — Gift product at no additional cost after qualifying purchases. This value is available in API version 64.0 and later.

### AreSubcategoriesIncluded

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### ExternalTarget

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** A target product or product category stored outside of Salesforce.

  **note:** This field is available through the API only.

### IsMinItemCountRequired

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 56.0
- **Description:** If `true`, the max value in the `RestrictionQuantity` field must be met before the promotion is applied. The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the promotion target.

### ProductSellingModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** ProductSellingModel
- **Relationship type:** relationship
- **Refers to:** [ProductSellingModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productsellingmodel.html)

### PromotionId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the promotion that you want to reference.

This is a relationship field.
- **Relationship name:** Promotion
- **Relationship type:** masterdetail
- **Refers to:** [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html)

### PromotionTierId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The ID of the promotion tier associated with the target. Only used with tiered promotions.

This is a relationship field.
- **Relationship name:** PromotionTier
- **Relationship type:** relationship
- **Refers to:** [PromotionTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontier.html)

### RestrictionQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** Maximum number of times the discount can be applied to the target.

### TargetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the product or product category that you want to target.

This is a polymorphic relationship field.
- **Relationship name:** Target
- **Relationship type:** polymorphic
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [ProductCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategory.html), [StandardShippingRate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-standardshippingrate.html)

### TargetOperator

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 59.0
- **Description:** For product and category targets, specify if the qualifying product or item in the qualifying category must be in the cart to determine if the cart satisfies the promotions criteria. For example, a quantity or amount across one or more items.

Possible values are:

- `EQUAL_TO`—Specifies that the qualifying product or item in the qualifying category must be in the cart.
- `NOT_EQUAL_TO`—Specifies that the qualifying product or item in the qualifying category isn’t required to be in the cart.
- `NONE`—Specifies that none of the other possible values apply. If the target type is for an order, you must use none.

### TargetProductCategoryName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The name of the product category referenced in the target.

### TargetProductName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The name of the product referenced in the target.

### TargetProductSku

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The stock keeping unit of the product referenced in the target.

### TargetRuleCriteriaType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Controls what promotion rules must be met for the promotion to be valid.

Possible values are:

- `ALL`—Specifies that all of the promotion rules must be met.
- `ANY`—Specifies that any of the promotion rules can be met.

### TargetStandardShippingRateName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 62.0

### TargetType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The target of the promotion.
- **Possible values:**
  - **Product** — Product — Applies the promotion to a single product.
  - **ProductCategory** — ProductCategory — Applies the promotion to a group of products.
  - **Shipping** — Shipping — Applies the promotion to all shipping methods on the order.
  - **StandardShippingRate** — StandardShippingRate — Applies the promotion to a single shipping method on the order.
  - **Transaction** — Transaction — Applies the promotion to the entire order.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PromotionTargetHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [PromotionTargetFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

