---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 23d1f30d3ddfa9869963eb0dd382d78d7c0a371f835d140c7340ea714ce55b40
title: ConnectApi.CartItemPromotionCollectionOutputRepresentation
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cart_item_promotion_collection_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_item_promotion_collection_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76c69ca1172d4a11d7564f8f3178c9b107b7c1dfb566ac7971f74877f63856eb
description: Promotions for the items in a cart.
---
# ConnectApi.CartItemPromotionCollectionOutputRepresentation

Promotions for the items in a cart.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| currencyIsoCode | String | Currency code associated with the cart. | 53.0 |
| items | [Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm#apex_methods_system_map "Contains methods for the Map collection type.")<String, [ConnectApi.​CartPromotionList​Representation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cart_promotion_list.htm "A list of promotions for a cart.")\> | Collection of promotions. | 52.0 |