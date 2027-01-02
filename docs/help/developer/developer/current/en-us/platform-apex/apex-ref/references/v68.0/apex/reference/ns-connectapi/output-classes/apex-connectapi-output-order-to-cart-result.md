---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c5b1c48c0954df1adfc7c0b1d71388d106e9c8a90f2bbeb41bf1df47eb228b30
title: ConnectApi.OrderToCartResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-order-to-cart-result.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-to-cart-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e7ec8cfbf0011a41a2941d7417f98a2e81bb2102e47eac637e900ca97ddfb51d
products:
  - Salesforce Platform
---

# ConnectApi.OrderToCartResult

Result of action adding an order to a cart.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cartId`|String|ID of the cart.|57.0|
|`totalFailedProductCount`|Integer|Number of products that couldn't be successfully added to the cart from the order.|57.0|
|`totalSucceededProductCount`|Integer|Number of products successfully added to the cart from the order.|57.0|
|`unaddedProducts`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.OrderToCartFailedProduct`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-order-to-cart-failed-product.md)>|List of products not successfully added to the cart.|57.0|

