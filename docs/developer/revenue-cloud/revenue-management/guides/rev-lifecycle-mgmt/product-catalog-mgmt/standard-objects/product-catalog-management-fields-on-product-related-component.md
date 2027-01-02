---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 959eb31aa55f160bf84dfcf3f4ac36eff3b6d3438270efcd3f0d5064c2726252
title: Product Catalog Management Fields on Product Related Component
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/product-catalog-management-fields-on-product-related-component.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-catalog-management-fields-on-product-related-component.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f15efa41e537f81d912d611495ca3b92ddfd178727db017edfa5bd7b3526fbf
products:
  - Revenue Cloud
---

# Product Catalog Management Fields on Product Related Component

Standard and custom fields extend the standard Product Related Component object for use in Product Catalog Management.

**See Also**  


-   [Product Related Component](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productrelatedcomponent.htm)

## Fields

### ChildProductClassificationId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort

**Description:** The child product classification that's associated with a product.

This field is a relationship field.

**Relationship Name:** ChildProductClassification

**Refers To:** ProductClassification

### QuoteVisibility

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Specifies the product-related component to display as a quote line item in the Transaction Line Editor and the quote document. The default value is Always.

Possible values are:

-   Always
-   Transaction Line Editor Only
-   Quote Document Only
-   Never

