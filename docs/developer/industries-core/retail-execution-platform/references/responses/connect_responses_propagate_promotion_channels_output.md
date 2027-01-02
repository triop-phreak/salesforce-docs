---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9445d7b1d740915121c904bdf4744557f22ebd6154b52a18dec3b62974a54603
title: Propagate Promotion Channels
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_propagate_promotion_channels_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_propagate_promotion_channels_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52218290e25b1097c340d24a6cbe61951b3a2ee63b55494dc4cbcf0cf9d764ad
products:
  - Consumer Goods
---
# Propagate Promotion Channels

Output representation of the propagate promotion channels operation.

## JSON Example

```
{
  "isSuccess": true,
  "insertedChannelCount": 12,
  "deletedChannelCount": 0
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isSuccess`|Boolean|Specifies whether the promotion's channels were propagated successfully.|68.0|
|`insertedChannelCount`|Integer|Specifies the number of promotion channel records created.|68.0|
|`deletedChannelCount`|Integer|Specifies the number of promotion channel records deleted.|68.0|
