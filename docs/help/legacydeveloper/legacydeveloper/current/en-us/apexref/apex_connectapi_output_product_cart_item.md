---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 68b637e220fb03b8b6c20458c621087a80d228d31c771840224547d888376413
title: ConnectApi.ProductCartItem
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_product_cart_item.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_product_cart_item.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b2161d92863dced04fcf6f5dad05c0412b47ef50ffccf133c9f6fa8262e6bb7
description: Cart items of a specific product type.
---
# ConnectApi.ProductCartItem

Cart items of a specific product type.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| cartItems | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CartItemResult](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_item_result.htm "Result after requesting a cart item.")\> | Items in a cart. | 60.0 |
| product | [ConnectApi.​CartItemProduct](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_product_summary.htm "Product summary for a cart item.") | Product summary for a cart item. | 60.0 |