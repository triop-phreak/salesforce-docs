---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17f86b4f82ec35cb060b92aea490f28ff72c98aacb8aa970d1c9de8a8effefc7
title: Product Catalog Management Fields on Product Component Group
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/product-catalog-management-fields-on-product-component-group.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-catalog-management-fields-on-product-component-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 807df9a555cb7c231a60ae084fc0c440a6c1f4c378ab7d2c19e8913e036bd9f5
products:
  - Revenue Cloud
---

# Product Catalog Management Fields on Product Component Group

Standard and custom fields extend the standard Product Component Group object for use in Product Catalog Management.

**See Also**  


-   [Product Component Group](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productcomponentgroup.htm)

## Fields

### ParentGroupId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The parent product component group in a nested group hierarchy for the same parent product. Available in API version 62.0 and later.

This field is a relationship field.

**Relationship Name:** ParentGroup

**Refers To:** ProductComponentGroup

