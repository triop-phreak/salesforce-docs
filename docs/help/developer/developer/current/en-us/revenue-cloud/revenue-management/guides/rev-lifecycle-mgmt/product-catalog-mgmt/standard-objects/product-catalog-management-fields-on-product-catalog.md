---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9489eccd131b6e9eeb6cd9c9a70866539ce29257f69ca96ee51e61f42a28f5d8
title: Product Catalog Management Fields on Product Catalog
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/product-catalog-management-fields-on-product-catalog.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-catalog-management-fields-on-product-catalog.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3c26e95dde7e5ce3d0b78c0ed256e49767516ec49e1085d783a1a17fbab839c
products:
  - Revenue Cloud
---

# Product Catalog Management Fields on Product Catalog

Standard and custom fields extend the standard Product Catalog object for use in Product Catalog Management. This object is available in API version 60.0 and later.

**See Also**  


-   [Product Catalog](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productcatalog.htm)

## Fields

### Code

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** A unique ID associated with the catalog. The maximum size is 80 alphanumeric characters.

### Description

**Type:** textarea

**Properties:** Create, Nillable, Update

**Description:** The description of the catalog that's used during design time. The maximum size is 255 alphanumeric characters.

### EffectiveEndDate

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date after which the product catalog is unavailable to end users.

### EffectiveStartDate

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort, Update

**Description:** The date on which the product catalog is available to end users.

### CatalogType

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The category of an entry in the catalog.

Possible values are:

-   `Sales`
-   `ServiceProcess`—Service Process

The default value is `Sales`.

