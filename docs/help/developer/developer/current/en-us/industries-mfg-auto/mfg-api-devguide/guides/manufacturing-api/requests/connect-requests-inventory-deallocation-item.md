---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fea0d156b66117272bc564983f8954de1947bab23be12d3ecb45cea067103202
title: Inventory Deallocation Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-inventory-deallocation-item.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-deallocation-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d99c8c1b98c7750dc85573f9790595bc87569ea2fd63b6e94a5203723b2a787e
products:
  - Manufacturing
---

# Inventory Deallocation Item

Individual inventory item for deallocation process.

## JSON Example


```nolang
{
  "sourceItemId": "0CoSG000006cqWo0AI",
  "sourceLocationIds": ["131SG000001ErblYAC", "131SG000001ErblYBC"],
  "deallocations": []
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`deallocations`|[Inventory Deallocation Location](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-deallocation-location.md)[]|List of deallocation data, including location and optional serialized product details.|<ul><li>Required if `sourceLocationIds` is not provided.</li><li>Cannot be combined with `sourceLocationIds`.</li></ul>|67.0|
|`sourceItemId`|String|The ID of the source item.|Required|66.0|
|`sourceLocationIds`|String[]|List of location IDs.|<ul><li>Required if `deallocations` is not provided.</li><li>Cannot be combined with `deallocations`.</li></ul>|66.0|

