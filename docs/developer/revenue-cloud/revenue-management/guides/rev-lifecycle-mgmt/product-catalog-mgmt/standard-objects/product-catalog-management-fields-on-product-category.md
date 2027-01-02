---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b7335462dd4235057a0103a0ae8c3c77fe36b0a5f1212bac46b3955587d9eaa
title: Product Catalog Management Fields on Product Category
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/product-catalog-management-fields-on-product-category.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-catalog-management-fields-on-product-category.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b554e2b750f9694e5f01cdcdc9dc808f7db231bb1c9daa752f4725e7f508c640
products:
  - Revenue Cloud
---

# Product Catalog Management Fields on Product Category

Standard and custom fields extend the standard Product Category object for use in Product Catalog Management.

**See Also**  


-   [Product Category](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productcategory.htm)

## Fields

### Code

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** A unique ID associated with the catalog. The maximum size is 80 alphanumeric characters.

### IsNavigational

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the category or subcategory is shown in the menu as a navigational breadcrumb (`true`) or not (`false`). Available in API version 62.0 and later.

The default value is `false`.

