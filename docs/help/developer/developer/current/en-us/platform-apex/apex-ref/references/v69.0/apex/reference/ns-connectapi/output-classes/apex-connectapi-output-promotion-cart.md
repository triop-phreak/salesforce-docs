---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 19c7bb4c9056ef0d43547a0e42856a5610210dd02ab07848b493d8cface1f51b
title: ConnectApi.PromotionCart
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-promotion-cart.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-promotion-cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ace931d8e6bc79d560b648fe530ff8259dd943564abb5486b569a4eebc0e54e8
products:
  - Salesforce Platform
---

# ConnectApi.PromotionCart

A cart, its items, and its adjustment groups.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cartAdjustment​Groups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.PromotionCartAdjustmentGroup`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-promotion-cart-adjustment-group.md)>|Cart adjustment groups belonging to the cart.|57.0|
|`cartItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.PromotionCartItem`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-promotion-cart-item.md)>|Cart items belonging to the cart.|57.0|
|`currencyIsoCode`|String|Currency code of the cart.|57.0|
|`id`|String|ID of the cart.|57.0|
|`totalAdjustment​BaseAmount`|String|Total adjustment base amount for the cart.|57.0|
|`totalNetAmount`|String|Total price of the cart, including adjustments.|57.0|
|`totalProduct​BaseAmount`|String|Total price of all cart items in the cart.|57.0|

**See Also**  


-   [ConnectApi.PromotionEvaluation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-promotion-evaluation.md)
-   [evaluate(salesTransaction)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercepromotions-static-methods.md#evaluatesalestransaction)

