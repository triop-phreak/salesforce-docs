---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 199d34f5dcd2e63e17ebfb04b8609e80ce06b10a7d27299e82f0fb3afff3158c
title: ConnectApi.ProductChild
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_child.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_child.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08d4171add2a2bf53718934d6fa8e2c664e070b78dc7284aa95dc6f41d0b6b49
description: Child product related to a parent product.
---
# ConnectApi.ProductChild

Child product related to a parent product.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| defaultQuantity | String | Default quantity of child products to be ordered. | 57.0 |
| isEntitled | Boolean | Specifies whether the child product can be viewed on the product detail page (true) or not (false). | 62.0 |
| productInfo | [ConnectApi.​ProductDetail](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_detail.htm "Details of a product.") | Product details of the child product. | 57.0 |