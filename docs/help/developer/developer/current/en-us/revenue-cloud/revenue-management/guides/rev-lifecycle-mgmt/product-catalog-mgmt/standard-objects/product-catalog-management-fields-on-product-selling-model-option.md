---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 53b77374e4c5c6ae4ea673a266a2ced5b732c016f3aa5556ab6344298a9eee92
title: Product Catalog Management Fields on Product Selling Model Option
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/standard-objects/product-catalog-management-fields-on-product-selling-model-option.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/product-catalog-management-fields-on-product-selling-model-option.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2fa401ca08577ae92c7068ba323d8f9edd2b6503d3c2223222082691807845d0
products:
  - Revenue Cloud
---

# Product Catalog Management Fields on Product Selling Model Option

Standard and custom fields extend the standard Product Selling Model Option object for use in Product Catalog Management. This object is available in API version 60.0 and later.

**See Also**  


-   [Product Selling Model Option](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_productsellingmodeloption.htm)

## Fields

### IsDefault

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates the default product selling model for a product. Setting a product selling model as default is optional. A product can only have one default product selling model.

The default value is `false`.

