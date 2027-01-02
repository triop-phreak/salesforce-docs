---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f8352dd6589cbc7545aedf44ee445d98459a74dbc612dab30a69f7c66a361f8
title: ProductCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_productcategory.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 326c327cd82bb65d96e6c502a64a8149ee527de834eb813a37f03507d083156c
products:
  - Consumer Goods
---
# ProductCategory

Represents the category that products are organized in.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### CatalogId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the catalog.

This is a relationship field.

**Relationship Name:** Catalog

**Relationship Type:** Master-Detail

**Refers To:** ProductCatalog

### Description

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The description of the category.

### IsNavigational

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The default value is false .

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced ( LastReferencedDate ) and not viewed.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** Name of the category.

### NumberOfProducts

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** The number of products in a category.

### ParentCategoryId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The ID of the product’s parent category.

This is a relationship field.

**Relationship Name:** ParentCategory

**Relationship Type:** Lookup

**Refers To:** ProductCategory

### SortOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Order that the category is displayed in.

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Provides the list of values that defines the Product Category.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ProductCategoryHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
