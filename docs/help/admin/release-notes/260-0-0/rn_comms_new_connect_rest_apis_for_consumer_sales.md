---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a8081985a188797d78878f2395ddaf71642f4033c1f7d49337620f2c2204afb
title: New Connect REST APIs for Consumer Sales
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_comms_new_connect_rest_apis_for_consumer_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_new_connect_rest_apis_for_consumer_sales.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c34ee7d7005c33455f3d2859649c39e8ed96c901686b187325b3dd6000db7d1
description: Use the new resources available with Consumer Sales to address your business requirements.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Connect REST APIs for Consumer Sales

Use the new resources available with Consumer Sales to address your business requirements.

Get a list of products for a specified catalog, category, or subcategory.

Make a POST request to the `/connect/consumer/products` resource.

New request body: ProductListInput

New response body: ProductListOutput

Get product details, such as attributes, hierarchy, or cardinality, for a specified product ID.

Make a POST request to the `/connect/consumer/products/${productId}` resource.

New request body: ProductDetailsInput

New response body: ProductBaseDetailsOutput

Retrieve details for multiple products.

Make a POST request to the `/connect/consumer/products/bulk` resource.

New request body: BulkProductSpecificationsInput

New response body: BulkProductSpecificationsOutput

Retrieve and update a product’s configuration from a configurator.

Make a POST request to the `/connect/consumer/configure` resource.

New request body: ProductConfigurationInput

New response body: ProductConfigurationOutput

Create a sales transaction, such as an order or a quote, with integrated pricing and configuration.

Make a POST request to the `/connect/consumer/place` resource.

New request body: PlaceSalesTransactionInput

New response body: PlaceSalesTransactionOutput

Create single order for all items present in the cart.

Make a POST request to the `/connect/consumer/checkout` resource.

New request body: CreateOrderFromCartInput

New response body: CreateOrderFromCartOutput

#### See Also

- [Salesforce Developer Guide: _Consumer Sales_](https://developer.salesforce.com/docs/atlas.en-us.comms_developer_guide.meta/comms_developer_guide/consumer_sales_in_rev_cloud_for_comms.htm)