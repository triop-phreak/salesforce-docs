---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1eeaa8a0d2ab2bfe9ec94d057eb3feceeace38f4165c9213ae9f77295cf5c7ff
title: Product Activation Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-product-activation-result-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-activation-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b29d7e8d0f934272dd37b482bfbb2907a0f5f480a34d83485441a86c4ccc7324
products:
  - Revenue Cloud
---

# Product Activation Result

Output representation of the activation outcome for a single product, including any errors that occurred while activating the product or its associated usage records.

## JSON Example


```nolang
{
  "productId": "01txx0000006i2hAAA",
  "errors": [
    {
      "productUsageResourceId": "0iUxx000000009",
      "usageResourceId": "0hUxx000000003",
      "message": "Usage Resource not found for product",
      "objectApiName": "ProductUsageResource",
      "fieldName": "UsageResourceId",
      "recordId": null,
      "recordName": null
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Usage Activation Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-usage-activation-error-output.md)[]|List of errors that occurred while activating the product or its associated usage records.|Big, 67.0|67.0|
|`productId`|String|ID of the Product2 record that this activation outcome describes.|Big, 67.0|67.0|

