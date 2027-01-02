---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84f97e6558ef4f5231e62a6dc7788e8e3e1dc6f688b053dce623c8ded2a0599e
title: ConnectApi.CartInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cart.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f39541329627161eb665a4e1342e38beca55ce39dc278ca1e4049a5d60f8dd2
products:
  - Salesforce Platform
---

# ConnectApi.CartInput

A cart.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`currencyIsoCode`|String|Currency ISO code of the cart.|Optional|57.0|
|`customFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`SObject`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md)>|Array of sObjects and custom fields for the sObjects. Standard fields are ignored. The custom fields must already be defined for the sObject. Currently, only the WebCart sObject is supported. Field-level security rules from the [shopper profile](https://help.salesforce.com/s/articleView?id=commerce.comm_create_shopper_profile.htm&type=5) are applied to the custom fields. The rules are applied for registered shoppers and for the guest shopper profile. See [Create a Cart and Cart Item with Custom Fields in a Commerce Store](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-commerce-cart-custom.html).|Optional|61.0|
|`effective​AccountId`|String|ID of the buyer account or guest buyer profile for which the request is made.If unspecified, the default value is determined from context.|Optional|49.0|
|`isSecondary`|Boolean|Specifies whether the cart is secondary (`true`) or not (`false`).If unspecified, defaults to `false`.|Optional|53.0|
|`name`|String|Name of the cart. The name can have up to 250 Unicode characters. Avoid using special characters in the cart name, including `\"'<>@!$#&%\{[]}`.<br/>If unspecified, a cart name is generated automatically using the pattern, `Untitled Cart - [Date] [Time]`.|Optional|49.0|
|`orderOwnerId`|String|ID of the owner of the order.|Optional|58.0|
|`type`|[`ConnectApi.​CartType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicarttype)|Type of cart. Vaues are:<ul><li>`Cart`—Cart created by a customer.</li><li>`PayNowReadOnly`—Clone of a Template cart that the customer can check out with using the Pay Now feature.</li><li>`Template`—Cart created by an internal user.</li></ul> If unspecified, defaults to `Cart`.|Optional|49.0|
|`typeAsString`|String|Type of the cart provided as a string.|Optional|59.0|

