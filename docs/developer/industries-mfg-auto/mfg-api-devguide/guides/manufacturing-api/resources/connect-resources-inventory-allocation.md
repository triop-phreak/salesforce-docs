---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcfdf6f5865bee81bc3398b842f38b10c5dfc830e8f634eb43b521210548f1bd
title: Inventory Allocation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/resources/connect-resources-inventory-allocation.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-resources-inventory-allocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65da008c9d3193b3f0b9817ba62397e0f6063fffd6b2bf25b25adc1cd3b1bfc9
products:
  - Manufacturing
---

# Inventory Allocation (POST)

Allocates the given source locations along with allocated quantities to selected item IDs.

## Resource


```nolang
/connect/inventory/allocation
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v66.0/connect/inventory/allocation
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


```nolang
{
  "allocationData": [
    {
      "sourceId": "0AoSG000006cqWo0AI",
      "items": [
        {
          "sourceItemId": "0CoSG000006cqWo0AI",
          "allocations": [
            {
              "allocatedQuantity": 10,
              "sourceLocationId": "131SG000001ErblYAC",
              "unbatchedSerializedProductIds": ["0SPRG0000008AA1AI", "0SPRG0000008AA2AI"]
            }
          ],
          "deallocationLocationIds": ["131SG000001ErblYBD"],
          "deallocations": [
            {
              "sourceLocationId": "131SG000001ErblYBE",
              "serializedProductIds": ["0SPRG0000009AA1AI", "0SPRG0000009AA2AI"]
            }
          ]
        }
      ]
    }
  ]
}
```

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`allocationData`|[Inventory Allocation Data](https://developer.salesforce.com/docs/industries/mfg-api-devguide/requests/connect-requests-inventory-allocation-data.md)[]|List of source or parent records for inventory allocation processing.|Required|66.0|

## Response Body for POST

[Inventory Allocation Output](https://developer.salesforce.com/docs/industries/mfg-api-devguide/responses/connect-responses-inventory-allocation-output.md)

