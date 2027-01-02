---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 534d3b786ff6a54b153ee9bdc42360bc15020e2dce498e055fc44a66268da3c4
title: Pricing Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-core-pricing-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-core-pricing-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d762caed4cd1119533aabd530ed23fa57f38f39297d34b9a5efdbb6547238b39
products:
  - Revenue Cloud
---

# Pricing Output

Output representation of a Salesforce pricing request.

## JSON Example


```nolang
{
"apiExecutionId": "612228038743152",
"pricingExecutionId": "612229738898095",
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
},
"pricingResultErrors": [],
"status": "Completed",
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`apiExecutionId`|String|Unique ID that's generated each time a pricing API is executed.|Small, 63.0|63.0|
|`error`|[Pricing Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-error-response.md)|Displays the error encountered when the request is processed. For example, a pricing procedure isn’t found.|Small, 60.0|60.0|
|`pricingExecutionId`|String|Unique ID that's generated each time a pricing process is executed.|Small, 63.0|63.0|
|`pricing​Result`|[Pricing Result](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-core-pricing-result.md)|Represents the outcomes associated with the output tags defined in the contextual definition for which the pricing engine establishes values. The initial attribute name is substituted for the output tag's designation. For instance, if the original attribute name specified in the Context Definition is "Subtotal," but during contextual setup, the output tag is denoted as "Total Price," the API output exhibits the initial attribute name "Subtotal" in the response.|Small, 60.0|60.0|
|`pricing​Result​Errors`|[Pricing Result Error[]](connect-responses-core-pricing-result-error.md)|Errors from the pricing request, if any.|Small, 60.0|60.0|
|`status`|String|Status of the pricing request. Valid values are `Completed` — Pricing is completed for all the line items, `Partially Completed` — Pricing is completed for some line items, or `Failed` — Pricing isn’t completed for the line items.|Small, 60.0|60.0|

