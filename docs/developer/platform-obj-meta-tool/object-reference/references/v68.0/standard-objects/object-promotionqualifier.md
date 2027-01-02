---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81fea112d40471982131f20cf0f46a3711c8a86fdede09cefe4428933f6e3f03
title: PromotionQualifier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-promotionqualifier.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionqualifier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 94ddd749a5b23c3ed8fbca8f772276d9c4113c85ad0bc22b7490f9a9d29b0e69
products:
  - Salesforce Platform
---
# PromotionQualifier

Represents the product, product category, or order that you want to target with your promotion qualifier in a B2B or D2C store.

## Version

Introduced in API version 52.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The PromotionQualifier object is available only if the B2B Commerce or D2C Commerce license is enabled.

## Fields

### ApproachingDiscountThreshold

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 64.0
- **Description:** The amount that a customer has to reach before seeing an approaching discount message.

For example, if a promotion qualifier minimum is set at $150 and this field is set at $50, then a customer receives a banner notification that they're approaching the discount when they have at least $50 in their cart.

### AreSubcategoriesIncluded

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### ExternalQualifier

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 56.0
- **Description:** A qualifying product or product category stored outside of Salesforce.

  **note:** This field is available through the API only.

### MinimumAmount

- **Type:** currency
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The minimum dollar amount that a buyer must purchase to qualify for the promotion.

### MinimumQuantity

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Description:** The minimum quantity that a buyer must purchase to qualify for the promotion.

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the promotion qualifier.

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
- **Description:** The ID of the promotion that you want to associate with your promotion qualifier.

This is a relationship field.
- **Relationship name:** Promotion
- **Relationship type:** masterdetail
- **Refers to:** [Promotion](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotion.html)

### PromotionTierId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 57.0
- **Description:** The ID of the promotion tier associated with the qualifier. Only used with tiered promotions.

This is a relationship field.
- **Relationship name:** PromotionTier
- **Relationship type:** relationship
- **Refers to:** [PromotionTier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontier.html)

### QualifierId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the qualifier.

This is a polymorphic relationship field.
- **Relationship name:** Qualifier
- **Relationship type:** polymorphic
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [ProductCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategory.html)

### QualifierOperator

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 59.0
- **Possible values:**
  - **EQUAL_TO** — EQUAL_TO
  - **NONE** — NONE
  - **NOT_EQUAL_TO** — NOT_EQUAL_TO

### QualifierProductCategoryName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The name of the product category referenced in the qualifier.

### QualifierProductName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The name of the product referenced in the qualifier.

### QualifierProductSku

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 55.0
- **Description:** The stock keeping unit of the product referenced in the qualifier.

### QualifierRuleCriteriaType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 59.0
- **Description:** The type of qualifier rule criteria.
- **Possible values:**
  - **All** — All
  - **Any** — Any

### QualifierType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The type of qualifier that you want to add to the promotion. `Product` applies the qualifier to a single product, `ProductCategory` to a predetermined group of products, and `TransactionTotal` to the entire order.
- **Possible values:**
  - **Product** — Product
  - **ProductCategory** — ProductCategory
  - **TransactionTotal** — TransactionTotal

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [PromotionQualifierFeed](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-feed.md)

- [PromotionQualifierHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

