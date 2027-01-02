---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 077bf7b41cf2b0278685cadf6faa5022544f1f7a3cad8fbd5e94244baa7a543b
title: Product Data Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/cme-dev/guides/comms-sales/business-apis/requests/connect-requests-product-data-input.md
canonical_url: https://developer.salesforce.com/docs/industries/cme-dev/guide/connect-requests-product-data-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2eace675e69af2e7dbf1f464724456fa9ddaaa7cfb05bd56ef26ec55bbc89a9f
products:
  - Industry Solutions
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

