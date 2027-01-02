---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b3a3a80bbd28f2eb018fbdd02af34f71d340e645fd31d731d48fd91b989235b
title: ProductCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/standard-objects/product-category.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/product-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1464eaf79d4deeaeda914c8110307c915147b8f69e734052490c6fc2d4791baf
products:
  - Industry Solutions
---
# ProductCategory

Represents a category used to organize products within a product catalog, such as a brand or flavor grouping. Categories can be nested under a parent category to form a hierarchy. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

No additional setup or permissions beyond standard object- and field-level security are required.

## Fields

### CatalogId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The product catalog that this category belongs to. This field is a relationship field. It's the master in a master-detail relationship (ProductCatalog is the master object).

**Relationship Name:** Catalog

**Refers To:** ProductCatalog

### Code

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** A unique code that identifies the category. This field is unique within your organization.

### CurrencyIsoCode

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The ISO code for the currency used for amount fields on this record, in orgs with multicurrency enabled. Possible values are: AED (UAE Dirham), USD (U.S. Dollar), and every other active currency ISO code configured for the org. The default value is USD.

### Description

**Type:** textarea

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** A description of the category.

### IsNavigational

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the category is used for navigation purposes, such as in a storefront's category menu. The default value is false.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed a record related to this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of the category.

### NumberOfProducts

**Type:** int

**Properties:** Filter, Group, Nillable, Sort

**Description:** The number of products directly associated with this category. This is a calculated, read-only field.

### ParentCategoryId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The parent category of this category, used to build a category hierarchy. This field is a relationship field.

**Relationship Name:** ParentCategory

**Refers To:** ProductCategory

### SortOrder

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The order in which this category is displayed relative to its sibling categories.

### Type

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of category, such as a brand or a flavor grouping. Possible values are Brand and Flavour.

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version and later.

- [ProductCategoryChangeEvent](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/change-event.md): Change events are available for the object.
- [ProductCategoryFeed](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/feed.md): Feed tracking is available for the object.
- [ProductCategoryHistory](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/history.md): History is available for tracked fields of the object.
- [ProductCategoryOwnerSharingRule](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/owner-sharing-rule.md): Sharing rules are available for the object.
- [ProductCategoryShare](https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/associated-objects/share.md): Sharing is available for the object.
