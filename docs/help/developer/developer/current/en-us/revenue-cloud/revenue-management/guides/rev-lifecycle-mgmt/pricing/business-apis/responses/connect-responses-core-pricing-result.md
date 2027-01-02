---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b3181133d662f7666dbc6c1977be502468be5944bce281595ac8e8b9969c28c
title: Pricing Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-core-pricing-result.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-core-pricing-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b088825b8baff86f8dced0c3cfaeea1925f5ec5995d17aafa37d75b00b1378f0
products:
  - Revenue Cloud
---

# Pricing Result

Output representation of the pricing result.

## JSON Example


```nolang
"pricingResult": {
"subtotal": [
{
"dataPath": [
"cart_1001",
"lineItem_1002"
],
"value": 300.0,
"errors": [],
"isSuccess": true
},
{
"dataPath": [
"cart_1001",
"lineItem_1001"
],
"value":400.0,
"errors": [],
"isSuccess": true
}
],
"netunitprice": [
{
"dataPath": [
"cart_1001",
"lineItem_1002"
],
"value": xx,
"errors": [],
"isSuccess": true
},
{
"dataPath": [
"cart_1001",
"lineItem_1001"
],
"value": xx,
"errors": [],
"isSuccess": true
}
]
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`dataPath`|String|Includes the entire data route for the specific element starting from the root node. The request must include the ID to construct the accurate data route. For example, if a `jsonDataString` property comprises a Cart [Id = Cart1] and its associated Cart Item [Id = CartItem1], then the data route for CartItem appears as [Cart1, CartItem1].|Small, 60.0|60.0|
|`errors`|[Pricing Error Response[]](connect-responses-pricing-error-response.md)|Displays processing errors related to the element as recognized by the data path.|Small, 60.0|60.0|
|`isSuccess`|Boolean|Displays if processing of the element for the specified data path is successful or not.|Small, 60.0|60.0|
|`value`|Object|Displays the value of the element into consideration. Element is uniquely identify by the data path.|Small, 60.0|60.0|

