---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b0f9e6019f08e2b60fb4040928f1761f8e6ca90a4724c6089fd22b24a0a6a965
title: Inventory Deallocation (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/resources/connect-resources-inventory-deallocation.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-resources-inventory-deallocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ecf386255694381bb323a1012c51a7057df7e129418801eb3b886aad2527e25d
products:
  - Manufacturing
---

# Inventory Deallocation (POST)

Deallocates the given source locations for selected item IDs.

## Resource


```nolang
/connect/inventory/deallocation
```

## Resource Example


```nolang
https://{yourInstance}.salesforce.com/services/data/v66.0/connect/inventory/deallocation
```

## Available Version

66.0

## HTTP Methods

POST

## Request Body for POST

### JSON Example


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

### Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`deallocationData`|[Inventory Deallocation Data](https://developer.salesforce.com/docs/industries/mfg-api-devguide/requests/connect-requests-inventory-deallocation-data.md)[]|List of source groups containing inventory items for deallocation process.|Required|66.0|

## Response Body for POST

[Inventory Deallocation Output](https://developer.salesforce.com/docs/industries/mfg-api-devguide/responses/connect-responses-inventory-deallocation-output.md)

