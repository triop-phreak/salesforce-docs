---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 43fb9ced25450489dad239ac2bafd2484fcfae79a372e13400a83c12c1bc355c
title: Inventory Actions Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/requests/connect-requests-inventory-actions-input-item.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-requests-inventory-actions-input-item.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e9c150d77285511bdaff55a372c2728fd6df8cee5e0bb7fa73ba1c3559c6de4
products:
  - Automotive
---

# Inventory Actions Item Input

Input representation to perform the inventory product transfer.

## JSON Example


```nolang
{
  "serializedProductId": "0jRxx000000009hEAA",
  "sourceLocationId": "131xx0000004FoLAAU",
  "destinationLocationId": "131xx0000004FpxAAE"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`destinationLocationId`|String|ID of the location to which a serialized product is transferred.|Required|59.0|
|`serializedProductId`|String|ID of the serialized product that is to be transferred from the source to destination.|Required|59.0|
|`sourceLocationId`|String|ID of the location from where a serialized product is to be transferred to its destination.|Required|59.0|

