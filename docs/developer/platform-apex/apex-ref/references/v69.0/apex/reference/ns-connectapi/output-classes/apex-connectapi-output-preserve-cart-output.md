---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 594a1b433be86c2d1dee700de8dc44df95fa5c722eb758aa561ba9d31a1493d3
title: ConnectApi.PreserveCart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-preserve-cart-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-preserve-cart-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13c8769d96c1d03abb1da59d8b2980952335f74046dfaba266605b435e5306d2
products:
  - Salesforce Platform
---

# ConnectApi.PreserveCart

Represents a preserved cart.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cartId`|String|ID of the authenticated cart.|60.0|
|`currencyIsoCode`|String|Currency ISO code for the authenticated cart.|60.0|
|`failedCartItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.CartItem​BasicResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item-basic-result.md)>|List of products that weren’t successfully transferred from the guest cart to the authenticated cart.|60.0|
|`numberOfProducts`|Integer|Total number of products in the guest cart.|60.0|
|`numberOfProductsWithError`|Integer|Total number of products that weren’t successfully transferred from the guest cart to the authenticated cart.|60.0|
|`numberOfProductsWithSuccess`|Integer|Total number of products successfully transferred from the guest cart to the authenticated cart.|60.0|
|`succeededCartItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.CartItem​BasicResult`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item-basic-result.md)>|List of products successfully transferred from the guest cart to the authenticated cart.|60.0|

