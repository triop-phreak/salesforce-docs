---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6998211291e2922542ff45a91cac403acf971d4ef4789c3ba993f40df015b3d0
title: New Connect REST APIs in Product Catalog Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_product_catalog_management_connect_api_resources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_catalog_management_connect_api_resources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ab5e83ef105b815ab12823825a579d8471e2bb685d9455063209a459e37b5d0
description: List and search product classifications that originate from either Enterprise Product Catalog (EPC) or Product Catalog Management (PCM) catalog sources. Also, manage multiple variants of a product more effectively by finding and setting up different properties before you place your quote or order.
products:
  - Cross Cloud
release: "262"
---
# New Connect REST APIs in Product Catalog Management

List and search product classifications that originate from either Enterprise Product Catalog (EPC) or Product Catalog Management (PCM) catalog sources. Also, manage multiple variants of a product more effectively by finding and setting up different properties before you place your quote or order.

Retrieve a paginated list of product classification IDs, or search for specific product classification IDs

Make a POST request to the `/revenue/product-catalog-management/product-classifications/list` resource to retrieve the list of product classifications. Specify the `searchTerm` property value in your request to get product classifications that contain the search term.

New request body: Product Classification List Input

New response body: Product Classification List Collection

Get parent variant products, and add one or more variations to a quote or an order

Make a POST request to the `/connect/pcm/products/variants` resource.

New request body: Product Variants Input

New response body: Product Variants

#### See Also

- [_Revenue Cloud Developer Guide_: Product Catalog Management Business APIs](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/product_catalog_management_business_api.htm)