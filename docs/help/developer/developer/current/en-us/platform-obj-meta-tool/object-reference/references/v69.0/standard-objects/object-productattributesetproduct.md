---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 79047e6c617118d0cf9681bfdcd6d6c9804b73f0c30c7e75c7db73466b3c185c
title: ProductAttributeSetProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productattributesetproduct.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productattributesetproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f48f737a69fc8cb270dfcaaca69d732f9ee8c9c66f0f7cdee1ef7d119dd0799b
products:
  - Salesforce Platform
---
# ProductAttributeSetProduct

Represents the product associated with a set of attributes.

## Version

Introduced in API version 50.0.

## Supported Calls

`create`, `delete`, `describeLayout()`, `describeSObjects()`, `getDeleted`, `getUpdated`, `query()`, `retrieve()`, `undelete`, `update`, `upsert`

## Special Access Rules
- You must have the B2B Commerce license and a CMS workspace to access products.

## Fields

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** The name of the product associated with the product attribute set.

### ProductAttributeSetId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the product attribute set.
- **Relationship name:** ProductAttributeSet
- **Relationship type:** relationship
- **Refers to:** [ProductAttributeSet](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productattributeset.html)

### ProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the product associated with the product attribute set.
- **Relationship name:** Product
- **Relationship type:** relationship
- **Refers to:** [Product2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-product2.html)

