---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cd738770b7fb6c0adb38af4c87cd83d11a47b8112d1f9635c07cffa850bea82
title: ConnectApi.PromotionCartDeliveryGroupInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cart-delivery-group.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart-delivery-group.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acbb46ade8a7cdd0a93ee1d5b82a8ac5f1c0d9d78b42647f65f9195197c657b4
products:
  - Salesforce Platform
---

# ConnectApi.PromotionCartDeliveryGroupInput

Cart delivery group input.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`cartDelivery​GroupId`|String|ID of the cart delivery group.|Required|57.0|
|`cartDelivery​GroupMethods`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​PromotionCart​DeliveryGroupInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart-delivery-group.md)>|List of cart delivery group methods.|Optional|60.0|
|`deliveryMethodId`|String|ID of the order delivery method.|Optional|57.0—59.0|

