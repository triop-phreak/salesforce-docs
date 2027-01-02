---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 22cf63e4b9e56512e38d3b364c608eb618931afec501870ea0b733b268d30326
title: Validation Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-validation-result-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-validation-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: caf167cbaff33411440eedf88faf790eba01faa76ddb2cf1484d19ed23c9a561
products:
  - Revenue Cloud
---

# Validation Result

Output representation of the validation results grouped by rule name.

## JSON Example

This example shows a validation result with errors and warnings.


```nolang
{
  "validationResult": {
    "validationErrors": [
      {
        "ruleName": "Usage vs Rating Effectivity",
        "errors": []
      }
    ],
    "validationWarnings": [
      {
        "ruleName": "Performance Optimization",
        "warnings": []
      }
    ]
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`validationErrors`|[Validation Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-validation-error-output.md)[]|List of validation errors grouped by rule name.|Big, 66.0|66.0|
|`validationWarnings`|[Validation Warning](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-validation-warning-output.md)[]|List of validation warnings grouped by rule name.|Big, 66.0|66.0|

