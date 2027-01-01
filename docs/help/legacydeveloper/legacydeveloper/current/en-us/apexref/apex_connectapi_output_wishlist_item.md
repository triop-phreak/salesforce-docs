---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 03fabdb3e8cb1bffa7b95997554f6dc2b980b89fd5412e1359e49f469a5f9817
title: ConnectApi.WishlistItem
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_wishlist_item.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist_item.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41677bf57845126efefdaf7e34dfc24879d05fd12717def52494d1ca2d49e271
description: Item in a wishlist.
---
# ConnectApi.WishlistItem

Item in a wishlist.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the product. | 49.0 |
| error | [ConnectApi.​ErrorResponse](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_error_response.htm "Base error response.") | Error information. | 49.0 |
| listPrice | Double | List price of the wishlist item. | 49.0 |
| productSummary | [ConnectApi.​CartItemProduct](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_product_summary.htm "Product summary for a cart item.") | Product summary for the wishlist item. | 49.0 |
| salesPrice | Double | Sales price of the wishlist item. | 49.0 |
| wishlistItemId | String | ID of the wishlist item. | 49.0 |

#### See Also

- [ConnectApi.WishlistItemCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist_item_collection.htm "Collection of wishlist items.")