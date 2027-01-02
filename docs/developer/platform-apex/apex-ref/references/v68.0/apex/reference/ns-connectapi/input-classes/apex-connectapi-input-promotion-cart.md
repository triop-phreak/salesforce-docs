---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd4ab445b083e0f666779c12ecfff7099a34d5225069d62cdca96ae4dfc6d5da
title: ConnectApi.PromotionCartInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-promotion-cart.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-promotion-cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e1110727621489076d6fd948b683b15429d8aa6a424d4fe65816455110f3cf69
products:
  - Salesforce Platform
---

# ConnectApi.PromotionCartInput

Cart during promotion evaluation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`cartAdjustment​Groups`|[ConnectApi.​PromotionCart​AdjustmentGroupInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart-adjustment-group.md#connectapipromotioncartadjustmentgroupinput)[]|Collection of cart adjustment groups associated with the items in the cart.|Optional|60.0|
|`cartDelivery​Groups`|[ConnectApi.​PromotionCart​DeliveryGroupInput](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart-delivery-group.md#connectapipromotioncartdeliverygroupinput)[]|Collection of cart delivery groups associated with the items in the cart. Available if shipping promotions are enabled.|Required when evaluating shipping promotions|60.0|
|`cartItems`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​PromotionCart​ItemInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-promotion-cart-item.md)>|A collection of items in the cart.|Required|57.0|
|`currencyIsoCode`|String|Three-letter ISO 4217 currency code associated with the cart.|Required for multi-currency orgs|57.0|
|`id`|String|ID of the cart.|Optional|57.0|

**See Also**  


-   [ConnectApi.PromotionEvaluateInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-promotion-evaluate.md)
-   [evaluate(salesTransaction)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercepromotions-static-methods.md#evaluatesalestransaction)

