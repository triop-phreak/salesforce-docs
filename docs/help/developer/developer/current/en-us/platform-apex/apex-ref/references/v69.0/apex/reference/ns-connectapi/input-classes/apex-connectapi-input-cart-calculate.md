---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1ffcec1e3455d61b1d3e2125690ba69034963dad96a4f7915bbe6b90b97f1111
title: ConnectApi.CalculateCartInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cart-calculate.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart-calculate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 71bba2d4c12167435bfaac98299162c795c30b8c194363ca7a8c63fc9e2a81e3
products:
  - Salesforce Platform
---

# ConnectApi.CalculateCartInput

Custom fields for a cart calculation.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`customFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`SObject`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md)>|Array of sObjects and custom fields for the sObjects. Standard fields are ignored. The custom fields must already be defined for the sObject. Currently, the WebCart, CartItem, and CartDeliveryGroup sObjects are supported. Field-level security rules from the [shopper profile](https://help.salesforce.com/s/articleView?id=commerce.comm_create_shopper_profile.htm&type=5) are applied to the custom fields. The rules are applied for registered shoppers and for the guest shopper profile. See [Create a Cart and Cart Item with Custom Fields in a Commerce Store](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-commerce-cart-custom.html).|Optional|63.0|

