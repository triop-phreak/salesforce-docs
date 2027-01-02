---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b07bf6575cd6c3da49bbdedea10534c6b1276265cd8ce5e617974dcf7f5d31fc
title: Product Classification
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/product-catalog-mgmt/business-apis/responses/connect-responses-product-classification-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-classification-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1e44e665bea2dcb8856699e249c0317663608eb1a50494a0ee512a36c0c1aeb5
products:
  - Revenue Cloud
---

# Product Classification

Output representation of the product classification details.

## JSON Example


```nolang
{
  "productClassification": {
    "id": "11BT10000004C9SMAU",
    "name": "class",
    "code": "code",
    "parentProductClassificationId": "11BDU0000004JXq2AM",
    "status": "Active"
  }
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Code of the product classification record.|Small, 61.0|61.0|
|`id`|String|ID of the product classification record.|Small, 60.0|60.0|
|`name`|String|Name of the product classification record. If data translation is set up and specified in the org, the translated description is available.|Small, 61.0|61.0|
|`parentProduct​Classification​Id`|String|ID of the parent product classification.|Small, 65.0|65.0|
|`status`|String|Status of the product classification record.|Small, 61.0|61.0|

