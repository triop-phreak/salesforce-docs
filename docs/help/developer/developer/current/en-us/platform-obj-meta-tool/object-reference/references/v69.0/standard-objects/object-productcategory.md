---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84f6ebff8a10c3ff873a76f05cb060214222589aee6a469eb62bec713ef0721d
title: ProductCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-productcategory.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8e73d573ab789b65a2fbd9da465e3b72b0b87c896a2105d14e5e1d70d5778a6
products:
  - Salesforce Platform
---
# ProductCategory

Represents the category that products are organized in.

## Version

Introduced in API version 45.0.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules
- You must have the B2B Commerce license and a CMS workspace to access product media.

## Fields

### Blockchain

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0

### CatalogId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort
- **Description:** The ID of the catalog.
- **Relationship name:** Catalog
- **Relationship type:** masterdetail
- **Refers to:** [ProductCatalog](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcatalog.html)

### Checksum

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 54.0

### Description

- **Type:** textarea
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The description of the category.

### ExternalContractAddress

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### IsNavigational

- **Type:** boolean
- **Properties:** Create, Defaulted on create, Filter, Group, Sort, Update
- **Introduced:** API version 49.0
- **Description:** The default value is `true`.
- **Default value:** true

### LastBlockchainSyncDate

- **Type:** datetime
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 55.0

### LatestBlockInfo

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0

### MarketplaceUrl

- **Type:** url
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 55.0

### MaxTokens

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### MaxTokensPerTxn

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### MaxTokensPerWallet

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### MetadataBaseUrl

- **Type:** url
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 54.0

### MinSignaturesContractAdmin

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0

### MinSignaturesFinanceAdmin

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 55.0

### MintedTokens

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

### Name

- **Type:** string
- **Properties:** Create, Filter, Group, idLookup, Sort, Update
- **Description:** Name of the category.

### NftCollectionStatus

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0

### NftCollectionStatusDescription

- **Type:** textarea
- **Properties:** Create, Nillable, Update
- **Introduced:** API version 54.0

### NumberOfProducts

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 46.0
- **Description:** The number of products in a category.

### ParentCategoryId

- **Type:** reference
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Description:** The ID of the product’s parent category.
- **Relationship name:** ParentCategory
- **Relationship type:** relationship
- **Refers to:** [ProductCategory](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-productcategory.html)

### Price

- **Type:** double
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 54.0

### SaleType

- **Type:** picklist
- **Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Introduced:** API version 54.0

### SortOrder

- **Type:** int
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 49.0
- **Description:** Order that the category is displayed in.

### StaticMetadataBlockchainUrl

- **Type:** url
- **Properties:** Create, Filter, Nillable, Sort, Update
- **Introduced:** API version 54.0

### Symbol

- **Type:** string
- **Properties:** Create, Filter, Group, Nillable, Sort, Update
- **Introduced:** API version 54.0

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ProductCategoryChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.md): Introduced in API version 55.0.

