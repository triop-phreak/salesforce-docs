---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 42abbab167f94b4f0f3db2e27dde21a2c2e9d09311e1e43dc5625243bd4a9b99
title: ProductCategoryProduct
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/standard-objects/product-category-product.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/product-category-product.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fe4b630eef8efee9afedd60f4b9ddc4ee1a982d6189b0ab44194992873ddaf3e
products:
  - Industry Solutions
---
# ProductCategoryProduct

Represents the association (junction) between a Product2 record and a ProductCategory record, indicating which categories a product belongs to and which one is its primary category. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

No additional setup or permissions beyond standard object- and field-level security are required.

## Fields

### CatalogId

**Type:** reference

**Properties:** Filter, Group, Sort

**Description:** The product catalog associated with this product-category association, derived from the related category. This field is a relationship field.

**Relationship Name:** Catalog

**Refers To:** ProductCatalog

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency used for amount fields on this record, in orgs with multicurrency enabled. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### IsPrimaryCategory

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this category is the product's primary category. The default value is false.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** An auto-generated name that identifies this product-category association record.

### ProductCategoryId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The product category in this association. This field is a relationship field. It's the master in a master-detail relationship (ProductCategory is the master object).

**Relationship Name:** ProductCategory

**Refers To:** ProductCategory

### ProductId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The product in this association. This field is a relationship field.

**Relationship Name:** Product

**Refers To:** Product2

### ProductToCategory

**Type:** string

**Properties:** Filter, Group, Sort

**Description:** A concatenated, filterable representation of the product-to-category association used for search and reporting.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [ProductCategoryProductChangeEvent](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/change-event.md): Change events are available for the object.
- [ProductCategoryProductFeed](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/feed.md): Feed tracking is available for the object.
- [ProductCategoryProductHistory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/history.md): History is available for tracked fields of the object.
- [ProductCategoryProductOwnerSharingRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [ProductCategoryProductShare](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/share.md): Sharing is available for the object.
