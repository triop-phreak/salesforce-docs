---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 54d3a7efbaa450bc9f52c10591d83555728f24dd021704331e30d69684476bb2
title: ProductConsumedState
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-productconsumedstate.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productconsumedstate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad8a188f852df56dd177e1c1e01b38d3fe6344c24c77440273af13334281cc55
products:
  - Salesforce Platform
---
# ProductConsumedState

Represents the status of an item from your inventory that was used to complete a work order or work order line item in Field Service.

## Version

Introduced in API version 53.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- Field Service must be enabled.

  **note:** To create products consumed, you need Read permission on product items.

  **note:** To delete products consumed, you need Edit, Create, and Read permission on product items.

## Fields

### ConsumedState

- **Type:** picklist
- **Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
- **Description:** The new state of the serialized product after it’s consumed

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** Name of the product.

### ProductConsumedId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The Product Consumed that is used for consuming the serialized products
- **Relationship name:** ProductConsumed
- **Relationship type:** masterdetail
- **Refers to:** [ProductConsumed](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productconsumed.html)

### SerializedProductId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The serialized product being consumed.
- **Relationship name:** SerializedProduct
- **Relationship type:** relationship
- **Refers to:** SerializedProduct

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [Product Consumed State History](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-history.md)

