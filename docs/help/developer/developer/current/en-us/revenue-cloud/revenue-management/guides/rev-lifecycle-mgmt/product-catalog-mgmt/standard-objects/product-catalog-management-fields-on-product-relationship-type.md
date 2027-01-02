---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b40b6ed18e368181b3692eeb3b6117834704fc498716ed7ff2a17f2b43359bb
title: Product Catalog Management Fields on Product Relationship Type
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/product-catalog-management-fields-on-product-relationship-type.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-catalog-management-fields-on-product-relationship-type.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f12e2ac979ae5a650536b7eaf40b2e43ab6954486bd6afd57b8c3502a7a6690
products:
  - Revenue Cloud
---

# Product Catalog Management Fields on Product Relationship Type

Standard and custom fields extend the standard Product Relationship Type object for use in Product Catalog Management.

**See Also**  


-   [Product Relationship Type](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productrelationshiptype.htm)

## Fields

### AssociatedProductRoleCat

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** The role that the associated component plays in the relationship.

Valid values are:

-   `BundleComponent`— The associated product is part of a bundle.
-   `ClassificationComponent`— The associated component is a product classification. Available in API version 61.0 and later

