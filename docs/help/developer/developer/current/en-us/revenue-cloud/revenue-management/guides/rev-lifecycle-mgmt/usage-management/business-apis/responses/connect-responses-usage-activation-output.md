---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7951a13c6a15fb115a01ef4c15d5a0dd364cba69a6e1be1d809a65685c8759d0
title: Usage Product Activation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-usage-activation-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-usage-activation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9523040212b33af329e7d50ed78162822f60ef9377283d72a95dc2e8c326d6b
products:
  - Revenue Cloud
---

# Usage Product Activation

Output representation of a usage product activation response.

## JSON Example


```nolang
{
  "success": true,
  "errors": null,
  "activatedProducts": [
    "01txx0000006i2hAAB"
  ],
  "activationResults": {
    "productActivationResults": [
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
          },
          {
            "productUsageResourceId": "0iUxx0000000678",
            "usageResourceId": "0hUxx000000004",
            "message": "Related Unit of measure records is inactive, activate it first.",
            "objectApiName": "ProductUsageGrant",
            "fieldName": "DefaultUnitofMeasure",
            "recordId": "1BXSM000000404f4AA",
            "recordName": "PUG-000000001"
          }
        ]
      }
    ],
    "productValidationResults": [
      {
        "productId": "01txx0000006i2gAAA",
        "validationResult": {
          "validationErrors": [
            {
              "ruleName": "Usage vs Rating Effectivity",
              "errors": [
                {
                  "errorCode": "EFFECTIVITY_MISMATCH",
                  "errorMessages": [
                    {
                      "errorMessage": "PUR and RCE effective date ranges must overlap for proper rating functionality.",
                      "errorDetails": [
                        {
                          "relatedObjectAPIName": "ProductUsageResource",
                          "records": [
                            {
                              "id": "0Wnxx0000004CDEAA2",
                              "name": "API Calls PUR"
                            }
                          ]
                        },
                        {
                          "relatedObjectAPIName": "RateCardEntry",
                          "records": [
                            {
                              "id": "0Rcxx0000004FGHAA2",
                              "name": "API Calls Rate Entry"
                            }
                          ]
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ],
          "validationWarnings": []
        }
      }
    ]
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`activated​Products`|String[]|ID of the product whose associated usage records were activated. The array contains at most one entry.|Big, 67.0|67.0|
|`activation​Results`|[Usage Activation Result](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-usage-activation-result-output.md)|Activation and validation outcome for the product in the request.|Big, 67.0|67.0|
|`errors`|[Generic Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-generic-error-output.md)[]|List of top-level API errors. For example, a guardrail violation or an invalid request.|Big, 67.0|67.0|
|`success`|Boolean|Indicates whether the API request was processed (`true`) or rejected at the top level (`false`).|Big, 67.0|67.0|

