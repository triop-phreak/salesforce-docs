---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 036ef1f1645e46034b78e0c2191199e90d97981114e53a1aab7bc6c290aa0233
title: ConnectApi.PromotionCartDeliveryGroupMethod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-cart-delivery-group-method-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-delivery-group-method-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cb1c323a43344d8c0feea2482482dea3b6608762c202d643dcd88572348f8c7
products:
  - Salesforce Platform
---

# ConnectApi.PromotionCartDeliveryGroupMethod

Cart delivery group method for a promotion.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`cartDelivery​MethodAdjustments`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​PromotionCart​DeliveryMethod​Adjustment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-delivery-method-adjustment-output.md)>|List of cart delivery method adjustments.|60.0|
|`cartDelivery​MethodId`|String|ID of the cart delivery method.|60.0|
|`price`|String|Price|60.0|
|`shippingRateId`|String|ID of the shipping rate.|62.0|
|`totalAdjustment​BaseAmount`|String|Total amount of the adjustment.|60.0|
|`totalNetAmount`|String|Final price of the cart item after all adjustments.|60.0|

