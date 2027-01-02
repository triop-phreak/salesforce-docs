---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 56bbfa9f0619e7480b1a3ce70b32e05036e51884bc26446078aa37b3a18f8084
title: ConnectApi.CartEvaluateTaxInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cart-evaluate-tax.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart-evaluate-tax.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fd95502874d41dfdd4e30fed843f2c1b4e08591f3d360dc6957d793c328278c
products:
  - Salesforce Platform
---

# ConnectApi.CartEvaluateTaxInput

Shipping address and custom fields used to calculate taxes for a cart.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`customFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`SObject`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md)>|Array of sObjects and custom fields for the sObjects. Standard fields are ignored. The custom fields must already be defined for the sObject. Currently, the WebCart, CartItem, and CartDeliveryGroup sObjects are supported. Field-level security rules from the [shopper profile](https://help.salesforce.com/s/articleView?id=commerce.comm_create_shopper_profile.htm&type=5) are applied to the custom fields. The rules are applied for registered shoppers and for the guest shopper profile. See [Create a Cart and Cart Item with Custom Fields in a Commerce Store](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-commerce-cart-custom.html).|Optional|63.0|
|`shippingAddress`|[`ConnectApi.CartShippingAddressInputRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart-shipping-address.md)|Shipping address for a cart.|Required|63.0|

