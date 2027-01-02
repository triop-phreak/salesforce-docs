---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a720430fdc3d11a55c8eb67168f7c0e91e026027bd00bf8bed06e9f34e113210
title: Product Data Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-discovery/business-apis/requests/connect-requests-product-data-input.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-requests-product-data-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2eace675e69af2e7dbf1f464724456fa9ddaaa7cfb05bd56ef26ec55bbc89a9f
products:
  - Revenue Cloud
---

# Product Data Input

Input representation of the product details such as the product ID and product selling model ID.

## JSON Example


```nolang
  "productData": [
    {
      "productId": "01txx0000006ivJAAQ",
      "productSellingModelId": "0jPxx000000009hEAA"
    },
    {
      "productId": "01txx0000006ivLAAQ",
      "productSellingModelId": "0jPxx000000009iEAABB"
    }
  ]
```

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`productId`|String|ID of the product.|Required|61.0|
|`product​Selling​ModelId`|String|ID of the product selling model.|Optional|61.0|

