---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fd27e215ccf599717cc97a09860c08f99b134e904ab93c59fe94ccf7c8df9ec
title: Inventory Deallocation Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-inventory-deallocation-input.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-deallocation-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66508a0706bbc09a4ab762bfcc193e43010b3152908bad2a89d80945dd8baa8f
products:
  - Manufacturing
---

# Inventory Deallocation Input

Input representation to cancel product item allocations.

## JSON Example


```nolang
{
  "deallocationData": [
    {
      "sourceId": "0AoSG000006cqWo0AI",
      "items": [
        {
          "sourceItemId": "0CoSG000006cqWo0AI",
          "sourceLocationIds": ["131SG000001ErblYAC", "131SG000001ErblYBC"],
          "deallocations": [
            {
              "sourceLocationId": "131SG000001ErblYAC",
              "serializedProductIds": ["0SPRG0000008AA1AI", "0SPRG0000008AA2AI"]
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
|`deallocationData`|[Inventory Deallocation Data](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-deallocation-data.md)[]|List of source groups containing inventory items for deallocation process.|Required|66.0|

