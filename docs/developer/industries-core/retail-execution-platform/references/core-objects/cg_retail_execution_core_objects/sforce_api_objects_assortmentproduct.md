---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f44b70b0d6bbdb08ec8068b6ce50c70580fe597f8d5fbe63cc9f803d1d8835db
title: AssortmentProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_assortmentproduct.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_assortmentproduct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4645c0713d0a7446a83531f8231f2f3b975a61d3e0845055627e810cd56ec79a
products:
  - Consumer Goods
---
# AssortmentProduct

Associate products to an assortment.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountProductNumber

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The product number or alphanumeric code used by an account to identify the product.

### AssortmentId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of the related assortment.

This is a relationship field.

**Relationship Name:** Assortment

**Relationship Type:** Master-Detail

**Refers To:** Assortment

### DefaultOrderQuantity

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Default quantity to order.

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The end date of the product's availability in the assortment.

### IsFavorite

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Top-selling items of a store.

### IsRequired

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the product is required in the assortment.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** User-defined name for the assortment.

### PriorityProductType

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the classification or type of product designated as a focus for sales and retail execution during a specific period.

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of each product within the assortment.

This is a relationship field.

**Relationship Name:** Product

**Relationship Type:** Lookup

**Refers To:** Product2

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The start date of the product's availability in the assortment.

### TargetFacing

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The target value for the 'Facings' metric in the primary survey.

### TargetPrice

**Type:** double

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The target value for the 'Pricing' metric (or question) in the primary survey.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AssortmentProductHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.
