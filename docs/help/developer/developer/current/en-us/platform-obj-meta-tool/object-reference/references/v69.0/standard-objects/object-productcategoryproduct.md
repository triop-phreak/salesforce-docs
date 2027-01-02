---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a57e3c87c0c47f8fd5e62519aecf67dbe827321efc57b3757dc416b710190e7b
title: ProductCategoryProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productcategoryproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategoryproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 333f9f8503e13a0e873a76ec90dcff0c0fac01ea297afd514079b5d5906e2d47
products:
  - Salesforce Platform
---
# ProductCategoryProduct

Holds the relation between product and product category to assign products to a category.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- You must have the Industries, Retail, or B2B Commerce license.

## Fields

### CatalogId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** The foreign key to the ProductCatalog ID of the Category.
- **Relationship name:** Catalog
- **Relationship type:** relationship
- **Refers to:** [ProductCatalog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcatalog.html)

### IsPrimaryCategory

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 47.0
- **Description:** Indicates if the ProductCategory is the primaryProductCategory for a given product in a ProductCatalog. The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the ProductCategoryProduct record.

### ProductCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** Foreign key to the ProductCategory ID.
- **Relationship name:** ProductCategory
- **Relationship type:** masterdetail
- **Refers to:** [ProductCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategory.html)

### ProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the product.
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### ProductToCategory

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 48.0
- **Description:** Concatenated Product ID and Category ID.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductCategoryProductHistory](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

- [ProductCategoryProductChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 55.0.

- [ProductCategoryProductOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- **[ProductCategoryProductEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md) (API version 55.0)**: Change events are available for the object.

