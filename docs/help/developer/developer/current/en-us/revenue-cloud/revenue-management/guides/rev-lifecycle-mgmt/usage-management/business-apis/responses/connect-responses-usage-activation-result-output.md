---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2f98c9c97b01f497ff0233b72618a60ee6fddae097644a82d02be300528a9dcf
title: Usage Activation Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-usage-activation-result-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-usage-activation-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b367f2afd62e7ecef34d158775e041cab1e303d360abe8ea6a4bb4de66f7461
products:
  - Revenue Cloud
---

# Usage Activation Result

Output representation that groups the activation outcome and the validation outcome for the product in a usage product activation request.

## JSON Example


```nolang
{
  "productActivationResults": [
    {
      "productId": "01txx0000006i2hAAA",
      "errors": []
    }
  ],
  "productValidationResults": [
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
|`product​ActivationResults`|[Product Activation Result](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-activation-result-output.md)[]|List of product activation results.|Big, 67.0|67.0|
|`product​ValidationResults`|[Product Validation Result](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-product-validation-result-output.md)[]|List of product validation results.|Big, 67.0|67.0|

