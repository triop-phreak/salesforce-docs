---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6895f2077bae088647d991a343ac622aa8c8d02ad78479ab353aebbfe357b2f3
title: New and Changed Connect REST APIs in Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_product_catalog_management_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_management_connect_api_resources.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97528475d58ef7f9c25b9b2df20e096b1ab20ef930398499305e8dab4bbd2ae7
description: Specify Enterprise Product Catalog (EPC) as a catalog source, and extend Product Details API to support your unique custom fields and objects. You can also get product classification details for EPC with the new API enhancements.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Connect REST APIs in Product Catalog Management

Specify Enterprise Product Catalog (EPC) as a catalog source, and extend Product Details API to support your unique custom fields and objects. You can also get product classification details for EPC with the new API enhancements.

Get product classification details for EPC

Make a POST request to the `/revenue/product-catalog-management/product-classifications/details` resource by specifying the `catalogSystems` input property value as `epc`.

New request body: Product Classification Details Input

New response body: Product Classification Details Collection

Specify the name of the catalog system to retrieve product details for a specified product ID

Make a GET request to the `/connect/pcm/products/productId` resource.

New request parameter: `catalogSystems`. Specify either `epc` or `pcm` as the value.

## Changed Connect REST API Request Bodies

Bulk Product Details Input

This request body has this new property.

`catalogSystems`—Name of the catalog system to retrieve the details for specified product IDs. You can specify either `epc` or `pcm` as the value.

Product Details Input

Improve product data accuracy and customization through partial-period usage details for different product configurations. Get the proration policy details for each product selling model option by specifying the details in Product Details API’s `additionalFields` property.

#### See Also

- [_Revenue Cloud Developer Guide_: Product Catalog Management Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/product_catalog_management_business_api.htm)
- [_Revenue Cloud Developer Guide_: Product Discovery Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/product_discovery_business_apis.htm)