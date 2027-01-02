---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd3b3cab1da83e361642091a6d527f852658a6e31094fc8ec1893aecbddb0614
title: ConnectApi.PromotionEvaluateInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-promotion-evaluate.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-promotion-evaluate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 420764b079589d4917b85a7367cca1c7bd8dc25c108de67502efbfb7816ac376
products:
  - Salesforce Platform
---

# ConnectApi.PromotionEvaluateInput

Find promotions that the customer is eligible for and compute their discounts.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`cart`|[`ConnectApi.PromotionCart​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-promotion-cart.md)|Cart and its items.|Required|57.0|
|`cartDelivery​Groups`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.PromotionCartDeliveryGroupInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-promotion-cart-delivery-group.md)>|List of cart delivery groups associated with the items in the cart. Available if shipping promotions are enabled.|Required when evaluating shipping promotions|57.0|
|`couponCodes`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|Collection of coupon codes to enable promotions. A customer can apply a maximum of two coupons per cart.|Optional|57.0|
|`effectiveAccount​Id`|String|ID of the account for which the request is made.|Required if `segments` isn’t specified|57.0|
|`isItemizeHeader​Adjustments`|Boolean|Specifies whether order-level adjustments are itemized (`true`) or not (`false`). If unspecified, the default value is `false`.|Optional|57.0|
|`parentProducts`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​PromotionParent​ProductsInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-promotion-parent-products.md)>|Collection of parent product IDs mapped to their variation product IDs.|Optional|57.0|
|`productCategories`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​PromotionProduct​CategoriesInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-promotion-product-categories.md)>|Collection of product IDs mapped to their associated category IDs.|Optional|57.0|
|`segments`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<String>|All promotions associated with promotion segments specified in this collection are active and can be evaluated against the cart. Additionally, any segments associated with a store or buyer group are also still evaluated against the cart. If this field is not present, only the promotions associated with a store or buyer group are evaluated.|Optional|57.0|
|`webStoreId`|String|ID of the store for which the request is made. If unspecified, defined segments must be used instead.|Optional|57.0|

**See Also**  


-   [evaluate(salesTransaction)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-commercepromotions-static-methods.md#evaluatesalestransaction)

