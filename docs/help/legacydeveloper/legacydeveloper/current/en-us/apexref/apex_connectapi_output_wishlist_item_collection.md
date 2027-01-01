---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 0e2204e2fe148e1d5da622d28d7f147e1f51c9f2c90b2f606d6aaf348bff10e4
title: ConnectApi.WishlistItemCollection
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_wishlist_item_collection.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist_item_collection.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 689d143a0ddccf1b45e801d06fefce1be7087749d0c7666acd2aad02b49277b2
description: Collection of wishlist items.
---
# ConnectApi.WishlistItemCollection

Collection of wishlist items.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currencyIsoCode | String | Three-letter ISO 4217 currency code associated with the product. | 49.0 |
| currentPageToken | String | Token identifying the current page. | 49.0 |
| currentPageUrl | String | Connect REST API URL identifying the current page. | 49.0 |
| hasErrors | Boolean | Specifies whether at least one of the results contains an error (true) or not (false). | 49.0 |
| items | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​WishlistItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist_item.htm "Item in a wishlist.")\> | Collection of wishlist items. | 49.0 |
| nextPageToken | String | Token identifying the next page, or null if there isn’t a next page. | 49.0 |
| nextPageUrl | String | Connect REST API URL identifying the next page, or null if there isn’t a next page. | 49.0 |
| previousPageToken | String | Token identifying the previous page, or null if there isn’t a previous page. | 49.0 |
| previousPageUrl | String | Connect REST API URL identifying the previous page, or null if there isn’t a previous page. | 49.0 |

#### See Also

- [ConnectApi.Wishlist](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_wishlist.htm "Wishlist, including summary and items.")