---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 338f238d244bddf7b042c94c07d8368dcbba2634acb15b01337a4d76af76ce5e
title: Product Classification List Collection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-product-classification-list-collection-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-classification-list-collection-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8878537e5f1d452c95b3031e252b66de4b974179cb97eb10af5442f3a05f118
products:
  - Revenue Cloud
---

# Product Classification List Collection

Output representation that contains a collection of product classification records along with any processing errors.

## JSON Example


```nolang
{
  "success": true,
  "errors": [],
  "productClassifications": [
    {
      "id": "11BT10000004C9SMAU",
      "name": "Mobile Devices",
      "code": "MOB_DEV",
      "parentProductClassificationId": "11BDU0000004JXq2AM",
      "status": "Active"
    },
    {
      "id": "11BT10000004C9TMAU",
      "name": "Mobile Accessories",
      "code": "MOB_ACC",
      "status": "Active"
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Product Catalog Management Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-p-c-m-error-output.md)[]|List of errors encountered during the processing of the API request.|Small, 67.0|67.0|
|`productClassifications`|[Product Classification](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-classification-output.md)[]|List of product classification records that match the request query.|Small, 67.0|67.0|
|`success`|Boolean|Indicates whether the API request is successful (`true`) or has failed (`false`).|Small, 67.0|67.0|

