---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ff6619e2a9e027a52620a4a3825d5cddcd59f50070388e6e0058cdf64d7f430
title: Inventory Deallocation Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-inventory-deallocation-data.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-deallocation-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4216c5a6f72329c6f6ff43fbeab53a5b0ba0d0565393baf62be6a660461b7511
products:
  - Manufacturing
---

# Inventory Deallocation Data

Source group containing inventory items for deallocation process.

## JSON Example


```nolang
{
  "sourceId": "0AoSG000006cqWo0AI",
  "items": []
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`items`|[Inventory Deallocation Item](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-deallocation-item.md)[]|List of inventory items under this parent.|Required|66.0|
|`sourceId`|String|The ID of the source entity.|Required|66.0|

