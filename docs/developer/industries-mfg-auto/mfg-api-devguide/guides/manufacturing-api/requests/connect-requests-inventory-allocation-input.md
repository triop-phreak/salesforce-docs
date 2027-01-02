---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1af1e9537d1ec8b741c772a8684d16bde77141ea4dc3163473586171adcfd76e
title: Inventory Allocation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-inventory-allocation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-allocation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d0de83e30d710f1e6f7a4167e93a742d811eec388634abc060543dd4f7b676dd
products:
  - Manufacturing
---

# Inventory Allocation Input

Input representation for inventory allocation.

## JSON Example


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

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`allocationData`|[Inventory Allocation Data](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-allocation-data.md)[]|List of source or parent records for inventory allocation processing.|Required|66.0|

