---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15eb05539fa5f172ed5a4c0178ad203ab652cac2840f5f44c26a34cf716c0c9d
title: ProductAttribute
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productattribute.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productattribute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd147b63b62193b15843e3a5537ac8712648c69ba7632c438db059383d1e8f15
products:
  - Salesforce Platform
---
# ProductAttribute

Represents the attributes that can be associated with a product.

## Version

Introduced in API version 50.0.

## Supported Calls

`create`, `delete`, `describeLayout()`, `describeSObjects()`, `getDeleted`, `getUpdated`, `query()`, `retrieve()`, `undelete`, `update`, `upsert`

## Special Access Rules
- You must have the B2B Commerce license and a CMS workspace to access products.

## Fields

### IsDefault

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 54.0
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the product attribute set.

### ProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the product that the attribute is associated with. This field is unique within your organization.
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### Sequence

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The order that product attributes appear in.

### VariantParentId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the variation parent record associated with the product attribute.
- **Relationship name:** VariantParent
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductAttributeChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 55.0.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- **[ProductAttributeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md) (API version 55.0)**: Change events are available for the object.

