---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1f2686585fb58dda5daf612160b878467afa6f5db96d626c01b5e822a6bbc1d
title: Propagate Promotion Channels Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/requests/connect_requests_propagate_promotion_channels_input.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_requests_propagate_promotion_channels_input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 15beae91e84485b729d21281f54e3a1c5d174e972a11caf685005a01bf5e2d9c
products:
  - Consumer Goods
---
# Propagate Promotion Channels Input

Input representation to propagate a promotion's channels to store-level promotion channels.

## JSON Example

```
{
  "promotionId": "0PRxx0000000001GAA"
}
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`promotionId`|String|Specifies the ID of the promotion whose channels to propagate. Maximum number of Promotion Ids per call: 1.|Optional|68.0|
