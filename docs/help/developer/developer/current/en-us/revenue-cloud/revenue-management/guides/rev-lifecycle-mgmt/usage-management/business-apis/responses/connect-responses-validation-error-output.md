---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 11c14930f55090b8406bd251b958b3531bd5869f91b938afd5df3c5719c23955
title: Validation Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-validation-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-validation-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ce1170b1125e32835b05eda28ffd25844e41d024567c39911a5f606aa6bb3d1
products:
  - Revenue Cloud
---

# Validation Error

Output representation of the validation errors grouped by rule name.

## JSON Example

This example shows a validation error grouped by rule name.


```nolang
{
  "validationErrors": [
    {
      "ruleName": "Usage vs Rating Effectivity",
      "errors": [
        {
          "errorCode": "EFFECTIVITY_MISMATCH",
          "errorMessages": []
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`ruleName`|String|Name of the validation rule. For example, `Usage vs Rating Effectivity`.|Big, 66.0|66.0|
|`errors`|[Errors](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-errors-output.md)[]|List of error code groups for this validation.|Big, 66.0|66.0|

