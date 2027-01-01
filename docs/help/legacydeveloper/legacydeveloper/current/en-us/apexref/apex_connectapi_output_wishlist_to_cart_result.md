---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1d5a09674e1565408c5399e040a11e58bdbaa6ab94c2b37c18598489490149b9
title: ConnectApi.WishlistToCartResult
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_wishlist_to_cart_result.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist_to_cart_result.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: e88883e09631c281285a9bf1aed5f93deab16004a5002755882002fae2348bda
description: Result of adding a wishlist to a cart.
---
# ConnectApi.WishlistToCartResult

Result of adding a wishlist to a cart.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| cartId | String | ID of the cart to which the products were added. | 49.0 |
| failedWishlist​ToCartItems | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CartItemResult](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_item_result.htm "Result after requesting a cart item.")\> | Wishlist items that weren’t successfully added to the cart. | 49.0 |
| productsFailed​Count | Integer | Total number of products that weren’t added to the cart. | 49.0 |
| productsRequested​Count | Integer | Total number of products requested to add to the cart. | 49.0 |
| productsSucceeded​Count | Integer | Total number of products that were successfully added to the cart. | 49.0 |
| succeededWishlist​ToCartItems | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​CartItemResult](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_item_result.htm "Result after requesting a cart item.")\> | Wishlist items that were successfully added to the cart. | 49.0 |