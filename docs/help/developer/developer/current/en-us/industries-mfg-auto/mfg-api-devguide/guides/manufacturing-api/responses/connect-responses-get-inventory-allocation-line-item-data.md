---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cee669b55f3fa0fb3718e1bb2bc20633eae243e5eff032d1f9cf0c551fd8cce
title: Get Inventory Allocation Line Item Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-get-inventory-allocation-line-item-data.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-get-inventory-allocation-line-item-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2f47b96c2376dc9dc6fe4fb4f23bb778663b13bc04e5ce3344c732b3c351d3fd
products:
  - Manufacturing
---

# Get Inventory Allocation Line Item Data

Allocation data associated to a line item.

## JSON Example


```nolang
{
  "lineItemId": "802SB00000LlpXdYAJ",
  "lineItemQuantity": 20,
  "productId": "01tSB000007D5DxYAK",
  "productName": "Speaker",
  "isSerialised": false,
  "successfulAllocatedQuantity": 12,
  "pendingAllocatedQuantity": 0,
  "requestedAllocatedQuantity": 12,
  "status": "PARTIALLY_ALLOCATED",
  "allocations": []
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`allocations`|[Get Inventory Allocation Location Data](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-get-inventory-allocation-location-data.md)[]|Allocated quantity per location for the line item.|Big, 66.0|66.0|
|`isSerialised`|Boolean|Product Serialisation boolean property.|Big, 66.0|66.0|
|`lineItemId`|String|Line Item Id.|Big, 66.0|66.0|
|`lineItemQuantity`|Double|Requested quantities of the product in the line item.|Big, 66.0|66.0|
|`pendingAllocatedQuantity`|Double|Aggregate quantity across locations that is pending allocation.|Big, 66.0|66.0|
|`productId`|String|Product Id of the requested product.|Big, 66.0|66.0|
|`productName`|String|Product Name.|Big, 66.0|66.0|
|`requestedAllocatedQuantity`|Double|Total quantity that was requested for allocation.|Big, 66.0|66.0|
|`status`|String|Allocation status of the line item.|Big, 66.0|66.0|
|`successfulAllocatedQuantity`|Double|Aggregate quantity across locations that was successfully allocated.|Big, 66.0|66.0|

