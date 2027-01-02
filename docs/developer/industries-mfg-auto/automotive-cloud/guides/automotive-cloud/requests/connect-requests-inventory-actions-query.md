---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f1aef27786abebd6f22eeaa2deffdf80b501394e2645b6f917b9d31e5ce89c39
title: Inventory Actions Query Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/automotive-cloud/guides/automotive-cloud/requests/connect-requests-inventory-actions-query.md
canonical_url: https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-requests-inventory-actions-query.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bdbda43a5d4bb55f7880843fa45fc666a4792ed73617a9998fa2c972355dc76
products:
  - Automotive
---

# Inventory Actions Query Input

Input representation to perform the inventory actions query.

## JSON Example


```nolang
{
  "items": [
    {
      "serializedProductId": "0jRxx000000009hEAA",
      "sourceLocationId": "131xx0000004FoLAAU",
      "destinationLocationId": "131xx0000004FpxAAE"
    },
    {
      "serializedProductId": "0jRxx00000000BJEAY",
      "sourceLocationId": "131xx0000004FoLAAU",
      "destinationLocationId": "131xx0000004FpxAAE"
    },
    {
      "serializedProductId": "0jRxx00000000CvEAI",
      "sourceLocationId": "131xx0000004FoLAAU",
      "destinationLocationId": "131xx0000004FpxAAE"
    }
  ]
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`items`|[Inventory Actions Item Input](https://developer.salesforce.com/docs/industries/automotive-cloud/guide/connect-requests-inventory-actions-input-item.md)[]|Details to perform the inventory product transfer.|Required|59.0|

