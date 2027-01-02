---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf2f8aa937faed2a9e28b3719f4ae134835baeabae0c89ee9bda66c75daf38d0
title: ProductQuantityRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-productquantityrule.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productquantityrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ee005f898aeb6f9191b1bb54bd627733707ae9f51d0e8999f4d31788f51d377
products:
  - Salesforce Platform
---
# ProductQuantityRule

Represents the relationship between a quantity rule and a product. This object assigns quantity rules to a product.

## Version

Introduced in API version 51.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- The ProductQuantityRule object is available only if the B2B Commerce license or Automotive Cloud license is enabled.

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the product quantity rule.

### ProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** ID of the product.

This field is a relationship field.
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

### PurchaseQuantityRuleId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** ID of the related purchase quantity rule.

This field is a relationship field.
- **Relationship name:** PurchaseQuantityRule
- **Relationship type:** masterdetail
- **Refers to:** [PurchaseQuantityRule](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-purchasequantityrule.html)

