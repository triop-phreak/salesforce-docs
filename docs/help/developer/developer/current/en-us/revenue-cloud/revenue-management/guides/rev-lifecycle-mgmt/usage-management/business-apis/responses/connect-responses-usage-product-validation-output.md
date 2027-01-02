---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a071b267edded57fe0ac1b6b2724db6748a1d99a32b12542d004e90fffdf909
title: Usage Product Validation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-usage-product-validation-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-usage-product-validation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6e56373669a699a91ee328654f50ae13749fc582ba64e93ccefe7abdd4514748
products:
  - Revenue Cloud
---

# Usage Product Validation

Output representation of all the performed validations.

## JSON Example

This example shows the validation output with errors and warnings.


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
            "validationErrors": [
              {
                "errors": [
                  {
                    "errorCode": "EFFECTIVITY_MISMATCH",
                    "errorMessages": [
                      {
                        "errorMessage": "PUR and RCE effective date ranges must have overlap for proper rating functionality",
                        "errorDetails": [
                          {
                            "relatedObjectAPIName": "ProductUsageRule",
                            "records": [
                              {
                                "id": "a0bxx0000004CqZAAU",
                                "name": "PUR-001"
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ],
                "ruleName": "Usage vs Rating Effectivity"
              }
            ],
            "validationWarnings": []
          }
        }
      ]
    }
  ],
  "success": false
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`success`|Boolean|Indicates whether the product validation passed (`true`) or failed (`false`).|Big, 66.0|66.0|
|`errors`|[Error Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-error-output.md)[]|List of top-level error details when validation fails.|Big, 66.0|66.0|

