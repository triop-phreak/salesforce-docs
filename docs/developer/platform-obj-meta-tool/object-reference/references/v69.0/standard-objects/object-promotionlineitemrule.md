---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 447d69a35d5f189befa7f20b081e18e50816bd853375ba3c4ed59000e09a4519
title: PromotionLineItemRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-promotionlineitemrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionlineitemrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 024c188d589ffdf026804469d90ba0c5a5455740ae0bc853dd5ffb3d742dfca6
products:
  - Salesforce Platform
---
# PromotionLineItemRule

Lists compound conditions about a promotion.

## Version

Introduced in API version 59.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### AreSubcategoriesIncluded

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 67.0
- **Default value:** false

### AssociatedReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the associated reference.
- **Relationship name:** AssociatedReference
- **Relationship type:** polymorphic
- **Refers to:** [PromotionQualifier](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotionqualifier.html), [PromotionTarget](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-promotiontarget.html)

### AssociatedType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort
- **Description:** Specifies the type of object the rule is associated with.
- **Possible values:**
  - **PromotionQualifier** — PromotionQualifier
  - **PromotionTarget** — PromotionTarget

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the promotion rule.

### OperatorType

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Operator type for promotion line item rule.

The default value is `EQUAL_TO`.
- **Possible values:**
  - **EQUAL_TO** — EQUAL_TO (default)
  - **GREATER_THAN** — GREATER_THAN
  - **GREATER_THAN_OR_EQUAL_TO** — GREATER_THAN_OR_EQUAL_TO
  - **LESS_THAN** — LESS_THAN
  - **LESS_THAN_OR_EQUAL_TO** — LESS_THAN_OR_EQUAL_TO
  - **NOT_EQUAL_TO** — NOT_EQUAL_TO
- **Default value:** EQUAL_TO

### ProductSellingModelId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 68.0
- **Relationship name:** ProductSellingModel
- **Relationship type:** relationship
- **Refers to:** [ProductSellingModel](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productsellingmodel.html)

### Type

- **Type:** picklist
- **Properties:** Create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** Specifies the type on which the rule is being applied.
- **Possible values:**
  - **Attribute** — Attribute
  - **Price** — Price
  - **Product** — Product
  - **ProductCategory** — ProductCategory

### TypeReferenceId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** ID of the type.
- **Relationship name:** TypeReference
- **Relationship type:** polymorphic
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html), [ProductCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategory.html)

### TypeValue

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 59.0
- **Description:** Value of the type selected.

