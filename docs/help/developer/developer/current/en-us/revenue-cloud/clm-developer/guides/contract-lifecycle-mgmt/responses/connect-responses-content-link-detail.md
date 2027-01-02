---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 49446234bfd25b8be45015da58dda5f35c9d02b2e1413e0ed0d891c30b029330
title: Content Link Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/clm-developer/guides/contract-lifecycle-mgmt/responses/connect-responses-content-link-detail.md
canonical_url: https://developer.salesforce.com/docs/revenue/clm-developer/guide/connect-responses-content-link-detail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0da5966bb67e2bf6ed57cbc1291f4b953e2caf959c56b5e77a0527c4d93a22f5
products:
  - Salesforce Contracts
---

# Content Link Detail

Output representation of the content link details for the specified reference IDs.

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`content`|String|Data of the fetched content.|Small, 62.0|62.0|
|`content​LinkId`|String|Record ID of the content link data.|Small, 62.0|62.0|

## JSON Sample


```nolang
{
  "contentLinkDataList": [
    {
      "contentLinkId": "0D56A000008yhfSAAQ",
      "content": "Content data here"
    }
  ]
}
```

