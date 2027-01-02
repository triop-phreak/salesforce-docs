---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 31a72819e852ed70f649cf44d89c9634233ca95098987eb40c917d17096bea37
title: Inventory Allocation Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-inventory-allocation-data.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-allocation-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 221961692f3b25bf6a94e9117e7f5b04017076616547fc1a52957a210a4ec79c
products:
  - Manufacturing
---

# Inventory Allocation Data

List of records associated to a source ID.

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
|`items`|[Inventory Allocation Item](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-allocation-item.md)[]|List of items data.|Required|66.0|
|`sourceId`|String|The parent record ID.|Required|66.0|

