---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d00dcda413e343d2c89e4abe302b631320d607535e6c9f4c404c196e3b2791c3
title: ProductCategoryProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_productcategoryproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_productcategoryproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed1e80b155a7d8a744422512a2e0ed82c4e51e51f0a7cd06f7abce13155afdf1
products:
  - Consumer Goods
---
# ProductCategoryProduct

Holds the relation between product and product category to assign products to a category.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Fields

### CatalogId

**Type:** reference

**Properties:** Filter, Group, Sort

**Description:** Foreign key to the ProductCatalog Id of the Category.

This is a relationship field.

**Relationship Name:** Catalog

**Relationship Type:** Lookup

**Refers To:** ProductCatalog

### EffectiveEndDate

**Type:** dateTime

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date after which the catalog is unavailable to end users.

### EffectiveStartDate

**Type:** dateTime

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date on which the catalog is available to end users.

### IsPrimaryCategory

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates if the ProductCategory is the primaryProductCategory for a given product in a ProductCatalog. The default value is false .

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Name of the ProductCategoryProduct record.

### ProductCategoryId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** Foreign key to the ProductCategory Id

This is a relationship field.

**Relationship Name:** ProductCategory

**Relationship Type:** Master-Detail

**Refers To:** ProductCategory

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Foreign key to the Product Id

This is a relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2

### ProductToCategory

**Type:** string

**Properties:** Filter, Group, Sort

**Description:** Concatenated Product ID and Category ID.

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The lifecycle state of the catalog. Possible values include: Draft, Active, Inactive

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ProductCategoryProductHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
