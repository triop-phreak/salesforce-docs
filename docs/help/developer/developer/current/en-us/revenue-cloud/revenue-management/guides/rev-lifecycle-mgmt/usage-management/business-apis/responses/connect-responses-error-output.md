---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c895aa9e0de6965134de8d5e42f6c9ffe76028dd42a6cad17956de5a9dba9271
title: Error Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a4016627aacc7e499cb273f09dccf208e67e590dd60d972f2673dbd44f7e55ec
products:
  - Revenue Cloud
---

# Error Details

Output representation of the top-level error detail when validation fails.

## JSON Example

This example shows a sample error response.


```nolang
{
  "errors": [
    {
      "errorCode": "VALIDATION_FAILED",
      "message": "Product validation completed with cross-entity errors",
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
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Standardized error code. For example, `VALIDATION_FAILED`.|Big, 66.0|66.0|
|`message`|String|Human-readable error message that describes the overall validation failure.|Big, 66.0|66.0|
|`products`|[Product Validation Result](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-validation-result-output.md)[]|List of product validation results.|Big, 66.0|66.0|

