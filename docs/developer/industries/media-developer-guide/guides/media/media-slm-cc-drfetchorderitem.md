---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c0da2c1edbf9ef4182eb23e2caec7844e7175b9c817a1161415464197a187326
title: DRFetchOrderItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/media-developer-guide/guides/media/media-slm-cc-drfetchorderitem.md
canonical_url: https://developer.salesforce.com/docs/industries/media-developer-guide/guide/media-slm-cc-drfetchorderitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 994622974d6e7a46758bf1ad5012b223a826d97faa8028655ce9c45dd8f8fddb
products:
  - Media
---

# DRFetchOrderItem

This Omnistudio Data Mapper fetches the details of item in an order during the Asset to Order workflow.

## Sample Input


```nolang
{
    "assetId": "02i4W000005CDNd",
    "orderId": "8014W000000lIcgQAE"
}
```

|Parameter|Required/Optional|
|---------|-----------------|
|assetId|Required|
|orderId|Required|

## Sample Output


```nolang
{
  "Item": [
    {
      "Id": "8024W000000iF41QAE"
    }
  ],
  "ItemList": "8024W000000iF41QAE"
}
```

## Called By

-   Workflow: Self care Subscription Page Active Asset Cancellation


    -   Integration Procedure: VPL360_CancelAssetItem

-   Workflow: Agent console Change Base Package


    -   Omniscript: vpls360csrChangeBasePackage


        -   Integration Procedure: VPL360_CSRBasePackageChange


