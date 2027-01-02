---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7152e73d07a3d43865e9c20ec77c62bf507b7dff0c8d53f3efee969e52f9d847
title: Pricing Result Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-core-pricing-result-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-core-pricing-result-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08c49307abd3c3ab8037423c92bf8a8edcaecce836e8282a79ba163f4d8ff110
products:
  - Revenue Cloud
---

# Pricing Result Error

Output representation of the pricing result error.

## JSON Example


```nolang
"pricingResultErrors": {
"Aggregateprice": [
{
"dataPath": [
"cart_1001",
],


"errors": [
{ 
“errorCode”: “Dummy”
“message”:
	}
       ]
   }
 ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`dataPath`|String[]|Includes the entire data route for the specific element starting from the root node. The request must include the ID to construct the accurate data route. For example, if a `jsonDataString` property comprises a Cart [Id = Cart1] and its associated Cart Item [Id = CartItem1], then the data route for CartItem appears as [Cart1, CartItem1].|Small, 60.0|60.0|
|`errors`|[Pricing Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-error-response.md)|Displays processing errors related to the element as recognized by the data path.|Small, 60.0|60.0|

