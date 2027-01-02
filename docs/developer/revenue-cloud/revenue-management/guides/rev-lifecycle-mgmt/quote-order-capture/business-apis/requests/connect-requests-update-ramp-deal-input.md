---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ecbf29a821a165e33770bc91bb78b9ee7d6c2d7605fb9292aec99e77b128d626
title: Update Ramp Deal Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/requests/connect-requests-update-ramp-deal-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-update-ramp-deal-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39550e3178b39c95f8c4fcd0fec38adbc6466d0834f8eb35bea00c3bd16544a1
products:
  - Revenue Cloud
---

# Update Ramp Deal Input

Input representation of the request to update a ramp deal.

## JSON Example


```nolang
{
  "executionSettings": {
       "executePricing": true,
       "executeConfigRules": false
  },
  "addedNodes": [
    {
      "contextNodePath": [
        "4f23961a5c98806f89305e064c67b397e93f1bb8a2a7a3a80db506f1d4110ee9", // Context ID
        "0Q0xx0000004CPACA2", //Quote or Order ID
        "RandomUUID" // random UUID for Quote Line Item or Order Item ID
      ],
      "contextNode": {
         "Discount": 10,
         "Quantity": 5,
         "ItemSegmentName": "Year 5",
         "StartDate":"2024-09-07T00:00:00.000Z",
         "EndDate":"2024-09-07T00:00:00.000Z"
      }
    }
  ],
  "updatedNodes": [
     {
      "contextNodePath": [
        "4f23961a5c98806f89305e064c67b397e93f1bb8a2a7a3a80db506f1d4110ee9", // Context ID
        "0Q0xx0000004CPACA2", //Quote or Order ID
        "0QLxx0000004CfIGAU" // Quote Line ID or Order Line ID to update
      ],
      "contextNode": {
          "Discount": 10,
          "Quantity": 5
      }
    } 
  ],
  "deletedNodes": [
    {
      "contextNodePath": [
        "4f23961a5c98806f89305e064c67b397e93f1bb8a2a7a3a80db506f1d4110ee9",
        "0Q0xx0000004CPACA2",
        "0QLxx0000004CfIGAU" // Quote Line Item ID to delete
      ]
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`added​Nodes`|[Context Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-node-input.md)[]|Details of the nodes to be added.|Required|62.0|
|`deleted​Nodes`|[Context Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-node-input.md)[]|Details of the nodes to be deleted.|Required|62.0|
|`execution​Settings`|[Execution Settings Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-execution-settings-input.md)[]|Settings to run the pricing or configuration rules.|Optional|62.0|
|`updated​Nodes`|[Context Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-context-node-input.md)[]|Details of the nodes to be updated.|Required|62.0|

