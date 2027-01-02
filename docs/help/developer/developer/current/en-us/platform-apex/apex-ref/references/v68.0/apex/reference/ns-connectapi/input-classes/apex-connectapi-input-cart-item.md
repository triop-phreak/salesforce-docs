---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 84445031ba80aecc622ca69e36db41e1fdc0836bbed62d97cbaf88d2c0c86c72
title: ConnectApi.CartItemInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-cart-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-cart-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c308d373dbe00eba116b079787165a80aac5b4514204e6b085bb61a928ff1bdc
products:
  - Salesforce Platform
---

# ConnectApi.CartItemInput

An item in a cart.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`cartDeliveryGroupId`|String|ID of the cart delivery group.|Optional|59.0|
|`customFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`SObject`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md)>|Array of sObjects and custom fields for the sObjects. Standard fields are ignored. The custom fields must already be defined for the sObject. Currently, only the CartItem sObject is supported. Field-level security rules from the [shopper profile](https://help.salesforce.com/s/articleView?id=commerce.comm_create_shopper_profile.htm&type=5) are applied to the custom fields. The rules are applied for registered shoppers and for the guest shopper profile. The custom fields can be of type Checkbox, Currency, Date, Email, LongTextArea, Number, Percent, Phone, Text, TextArea, Url, Address, or Location. The `customFields` property isn't supported in stores built on an Aura template. See [Create a Cart and Cart Item with Custom Fields in a Commerce Store](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/connectapi-examples-commerce-cart-custom.html).|Optional|61.0|
|`productId`|String|ID of the product.|Required when adding an item to a cart<br/>Not supported when updating a cart item|49.0|
|`productSellingModelId`|String|The ID of the product selling model associated with Product2.|Optional|59.0|
|`quantity`|String|Quantity of the cart item. Use a value that can be converted to BigDecimal.|Required|49.0|
|`subscriptionTerm`|Integer|The total number of terms in the subscription period.|Optional|59.0|
|`subType`|[`ConnectApi.​CartItemSubType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartitemsubtype)|Subtype of item in a cart.Possible values are:<ul><li>`Bonus`—A bonus product.</li><li>`Gift`—A gift product.</li></ul>|Optional|64.0|
|`type`|[`ConnectApi.​CartItemType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartitemtype)|Type of item in a cart. Value is `Product`.<ul><li>`DeliveryCharge`</li><li>`Product`</li></ul>|Required when adding an item to a cart<br/>Not supported when updating a cart item|49.0|

