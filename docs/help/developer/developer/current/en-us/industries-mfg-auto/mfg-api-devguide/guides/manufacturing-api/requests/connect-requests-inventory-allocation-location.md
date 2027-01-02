---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 370ac5319f527a518a1f13638d26bb3fdf385211dd2bb80f72e0b66e5c0b6526
title: Inventory Allocation Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-inventory-allocation-location.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-allocation-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7f30bf2f7050b00763e462737375721e8e3f0495ff694e603c7a9f356d82fadb
products:
  - Manufacturing
---

# Inventory Allocation Location

Individual location ID with allocated quantity.

## JSON Example


```nolang
{
  "allocatedQuantity": 10,
  "sourceLocationId": "131SG000001ErblYAC",
  "unbatchedSerializedProductIds": ["0SPRG0000008AA1AI", "0SPRG0000008AA2AI"]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`allocatedQuantity`|Double|Quantity allocated from the source location.|Required if the product is unbatched and non-serialized.|66.0|
|`sourceLocationId`|String|The ID of the source location receiving the inventory.|Required|66.0|
|`unbatchedSerializedProductIds`|String[]|List of serialized product IDs for non-batched serialized product items.|Required with non-batched serialized products only.|67.0|

