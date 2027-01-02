---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9be8810abb5fc3a06829ab0e83ad586d2bb781f1d8442851015d7338180e9c84
title: Inventory Allocation Item
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-inventory-allocation-item.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-allocation-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d4442ea628927b5def38301f94df7769637c757a6bd374cd50c920c867d6530
products:
  - Manufacturing
---

# Inventory Allocation Item

Individual inventory item ID with locations for allocation process.

## JSON Example


```nolang
{
  "sourceItemId": "0CoSG000006cqWo0AI",
  "allocations": [],
  "deallocationLocationIds": ["131SG000001ErblYBA", "131SG000001ErblYCD"],
  "deallocations": []
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`allocations`|[Inventory Allocation Location](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-allocation-location.md)[]|List of allocations data.|Required if `deallocations` is not provided.|66.0|
|`deallocationLocationIds`|String[]|List of location IDs.|Optional|66.0|
|`deallocations`|[Inventory Deallocation Location](https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-deallocation-location.md)[]|List of deallocation data, including location and optional serialized product details.|Required if `allocations` is not provided.|67.0|
|`sourceItemId`|String|The ID of the item.|Required|66.0|

