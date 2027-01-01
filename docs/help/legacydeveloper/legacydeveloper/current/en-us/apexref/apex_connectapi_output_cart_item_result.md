---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 784868e5277682c3ddd461e27afa1f18d80160714777bff0eee33b6377aea0f0
title: ConnectApi.CartItemResult
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cart_item_result.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_item_result.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3bea066f078d1fe495a6d9839c4851c96f4a67ce8ae496b997acad2dd6375fcc
description: Result after requesting a cart item.
---
# ConnectApi.CartItemResult

Result after requesting a cart item.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| cartItem | [ConnectApi.​AbstractCartItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_cart_item.htm "A cart item.") | Cart item. | 49.0 |
| message | String | Message when the request isn’t successful. | 49.0 |
| status | String | Status for the request. | 49.0 |

#### See Also

- [ConnectApi.CartItemCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_item_collection.htm "A collection of items in a cart.")
- [ConnectApi.WishlistToCartResult](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist_to_cart_result.htm "Result of adding a wishlist to a cart.")