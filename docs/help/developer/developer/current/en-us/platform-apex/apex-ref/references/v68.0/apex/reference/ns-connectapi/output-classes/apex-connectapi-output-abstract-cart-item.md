---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e211417d8e71fa6af63c8228d05dcd4bc47c15e373f361e41a7a6fe52a722ddc
title: ConnectApi.AbstractCartItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-cart-item.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-cart-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c72da7bb240502318e0b78aca4f2157530f799b90fa62b148b34730db7d77168
products:
  - Salesforce Platform
---

# ConnectApi.AbstractCartItem

A cart item.

This class is abstract.

Superclass of:

-   [ConnectApi.CartItem](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item.md)
-   [ConnectApi.CartItemWithoutPrice](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-item-no-price.md)

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`billingFrequency`|[`ConnectApi.​BillingFrequency`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapibillingfrequency)|Reserved for future use.|59.0|
|`cartDeliveryGroupId`|String|ID of the cart delivery group.|60.0|
|`cartId`|String|ID of the cart.|49.0|
|`cartItemId`|String|ID of the item.|49.0|
|`childProduct​Count`|Integer|Number of child products in the cart that are associated with the item. A cart item can have child products if the `productClass` of the item is `Bundle`. For nested bundles, which include a child product that's also a bundle, `childProductCount` includes all child products.|62.0|
|`customFields`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`SObject`](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/sobject/apex-methods-system-sobject.md)>|Array of sObjects and viewable custom fields for the sObjects. Standard fields are ignored. Currently, only the CartItem sObject is supported. Field-level security rules from the [shopper profile](https://help.salesforce.com/s/articleView?id=commerce.comm_create_shopper_profile.htm&type=5) are applied to the custom fields. The rules are applied for registered shoppers and for the guest shopper profile.|61.0|
|`isShipping​ChargeNot​Applicable`|Boolean|Specifies whether the shipping charge for the cart item is waived (`true`) or not (`false`). If the value is `true`, the cart item is classified as a digital product.|64.0|
|`messagesSummary`|[`ConnectApi.​CartMessagesSummary`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-messages-summary.md)|Messages summary for the item.|49.0|
|`name`|String|Name of the item.|49.0|
|`parentCart​ItemId`|String|ID of the item’s parent cart item. The value is empty if the item is a top-level cart item.|62.0|
|`productDetails`|[`ConnectApi.​CartItemProduct`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-cart-product-summary.md)|Summary of the product details.|49.0|
|`productId`|String|ID of the product.|49.0|
|`productSelling​ModelId`|String|Reserved for future use.|59.0|
|`promotion​DisplayName`|String|Promotion display name for a bonus product.|64.0|
|`quantity`|String|Quantity of the item.|49.0|
|`sellingModelType`|[`ConnectApi.​SellingModelType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapisellingmodeltype)|Reserved for future use.|60.0|
|`subType`|[`ConnectApi.​CartItemSubType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartitemsubtype)|Subtype of item in a cart. Values are:<ul><li>`Bonus`—A bonus product.</li><li>`Gift`—A gift product.</li></ul>|64.0|
|`subscriptionTerm`|Integer|Reserved for future use.|59.0|
|`type`|[`ConnectApi.​CartItemType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicartitemtype)|Type of item in a cart. Values are:<ul><li>`DeliveryCharge`</li><li>`Product`</li></ul>|49.0|

**See Also**  


-   [ConnectApi.CartItemResult](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-cart-item-result.md)

