---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c251aefedc689cfa12f47ec41f1843a4009e859923777dfe30beab191e5ebb70
title: Inventory Deallocation Location
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/requests/connect-requests-inventory-deallocation-location.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-requests-inventory-deallocation-location.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 370830597d494ce0ece748ef2c8d495eadc1dc26b72c6e6e823c0fc8b14d5352
products:
  - Manufacturing
---

# Inventory Deallocation Location

Individual location with serialized or batched product IDs for deallocation.

## JSON Example


```nolang
{
  "sourceLocationId": "131SG000001ErblYAC",
  "serializedProductIds": ["0SPRG0000008AA1AI", "0SPRG0000008AA2AI"]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`serializedProductIds`|String[]|List of serialized product IDs for batched or non-batched serialized products.|Optional|67.0|
|`sourceLocationId`|String|ID of the source location for deallocation.|Required|67.0|

