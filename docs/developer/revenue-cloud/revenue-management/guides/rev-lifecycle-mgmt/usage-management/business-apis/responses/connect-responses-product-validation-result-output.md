---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c16442c054f7002fa63f3a84ce55f11e5e3bc44d4eb45039e8c24fc3120dde4
title: Product Validation Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-product-validation-result-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-validation-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff932a6e753c88eaaa0bff5a7ec2731f6e73da552b2106dc9ac6be41767f3f70
products:
  - Revenue Cloud
---

# Product Validation Result

Output representation of the validation result for a specific product.

## JSON Example

This example shows the product validation result.


```nolang
{
  "products": [
    {
      "productId": "01txx0000006i2gAAA",
      "validationResult": {
        "validationErrors": [],
        "validationWarnings": []
      }
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`productId`|String|Unique product ID that's being validated.|Big, 67.0|67.0|
|`validationResult`|[Validation Result](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-validation-result-output.md)|Validation results grouped by rule name.|Big, 67.0|67.0|

