---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ee53b0ae75d6a8f6ad472e0d86cfd18a9fa962ab433a9b66a218aeacfbe6553d
title: Seller Details Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/requests/connect-requests-seller-details-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-seller-details-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 845b74411ca41e7ffa43889b48a67e4f87796c3f66b6dbaf2d3ddf22e33765fe
products:
  - Revenue Cloud
---

# Seller Details Input

Input representation of the seller details for tax calculation.

## JSON Example


```nolang
{
  "code": "ADIDAS"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`code`|String|Seller code as specified in the tax engine.|Required|62.0|

