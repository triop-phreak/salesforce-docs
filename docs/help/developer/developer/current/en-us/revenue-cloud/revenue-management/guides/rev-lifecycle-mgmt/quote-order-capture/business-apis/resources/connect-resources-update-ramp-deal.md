---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c2a65c9024a6f6d53f05e726162ffd379423d1e3462c4be4a9d34270132c85a
title: Update Ramp Deal (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/business-apis/resources/connect-resources-update-ramp-deal.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-resources-update-ramp-deal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23e6a29d468ea3f31f8855fd0be3662f8faa0178c6e1c0d5c286a6268b61ca0b
products:
  - Revenue Cloud
---

# Update Ramp Deal (POST)

Modify a ramp deal in scenarios where a segment has updates such as quantity, discount, or date change.

Update a ramp deal in these scenarios.

-   A segment has quantity or discount changes.
-   A trial segment or custom segment has a date change. A custom segment is an added or deleted segment. In this scenario, you can update a ramp deal during the initial sale before assetization.

This API request returns the updated context with the context ID. You must call the Place Sales Transaction (POST) API by specifying this context ID to apply the ramp deal updates. See [Place Sales Transaction (POST) API](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/connect_resources_place_sales_transaction.htm).

This API is applicable when you're working with line ramps. To work with ramp deals for groups, you must use the Place Sales Transaction API and specify the `groupRampActions` property.

## Resource


```nolang
/connect/revenue-management/sales-transaction-contexts/{resourceId}/actions/ramp-deal-update
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v68.0/connect/revenue-management/sales-transaction-contexts/{4f23961a5c98806f89305e064c67b397e93f1bb8a2a7a3a80db506f1d4110ee9}/actions/ramp-deal-update
```

## Available Version

62.0

## HTTP Methods

POST

## Path Parameter for POST

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`resourceId`|String|ID of the context data that’s used to build the pricing procedure. Get the context instance ID by invoking the Context Service API. See [Context Service (POST)](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/connect_resources_create_context.htm).|Required|62.0|

## Request Body for POST

**JSON Example**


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

**Properties**

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`added​Nodes`|[Context Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-context-node-input.md)[]|Details of the nodes to be added.|Required|62.0|
|`deleted​Nodes`|[Context Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-context-node-input.md)[]|Details of the nodes to be deleted.|Required|62.0|
|`execution​Settings`|[Execution Settings Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-execution-settings-input.md)[]|Settings to run the pricing or configuration rules.|Optional|62.0|
|`updated​Nodes`|[Context Node Input](https://developer.salesforce.com/docs/revenue/revenue-management/requests/connect-requests-context-node-input.md)[]|Details of the nodes to be updated.|Required|62.0|

## Response Body for POST

[Ramp Deal Service](https://developer.salesforce.com/docs/revenue/revenue-management/responses/connect-responses-ramp-deal-service-output.md)

