---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9759f6035c52b72bcf5ad1af593c09547d80cd342871720069fed35182303903
title: Pricing Execution Waterfall Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/pricing/business-apis/responses/connect-responses-api-execution-waterfall-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-api-execution-waterfall-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cd21247d498de12641ff24a4edaf90f1952836dfa268b41a89a89432203b8d68
products:
  - Revenue Cloud
---

# Pricing Execution Waterfall Response

Output representation of the execution process that's associated with a pricing waterfall.

## JSON Example


```nolang
{
  "apiEndpoint": "/connect/core-pricing/pricing",
  "apiExecutionId": "263369316770986",
  "apiExecutionLogRepresentationList": [
    {
      "message": [
        "The Pricing API couldn't be run. Try again, and if the issue persists, ask your admin for help."
      ]
    }
  ],
  "currencyCode": "USD",
  "executionId": "263369316895959",
  "id": "263369316895960",
  "lineItemId": null,
  "referenceKey": "referenceKey-ABCD",
  "success": false,
  "usageType": "Api_Execution"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`apiEndpoint`|String|API endpoint that ran during the pricing request.|Small, 63.0|Small, 63.0|
|`apiExecutionId`|String|Unique execution ID that's generated each time a pricing API is executed.|Small, 63.0|Small, 63.0|
|`apiExecution​LogRepresentation​List`|[API Execution Log Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-api-execution-log.md)[]|List of API execution logs.|Small, 63.0|63.0|
|`currencyCode`|String|Currency code that’s stored in each API log record for the pricing execution.|Small, 67.0|Small, 67.0|
|`error`|[Pricing Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-pricing-error-response.md)|Error details of the pricing execution process.|Small, 63.0|Small, 63.0|
|`executionId`|String|Unique ID that's generated each time a pricing process is executed.|Small, 63.0|Small, 63.0|
|`id`|String|Unique record ID of the waterfall response.|Small, 65.0|Small, 65.0|
|`lineItemId`|String|Unique ID of the line item that's associated with this pricing execution.|Small, 59.0|Small, 59.0|
|`referenceKey`|String|The reference ID that a consuming workstream provides in the API to search for the specific logs in the Pricing Operations Console.|Small, 63.0|Small, 63.0|
|`success`|Boolean|Indicates whether the API execution is successful (`true`) or not (`false`).|Small, 63.0|Small, 63.0|
|`usageType`|String|Usage type of the API execution.|Small, 63.0|Small, 63.0|

