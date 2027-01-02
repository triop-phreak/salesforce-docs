---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff80b47025fd206f89584ed2d8a9e1a52b6e5dec90fb6e310149770a8f099586
title: Validation Warning
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-validation-warning-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-validation-warning-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23200351a8854eb543ba12465860fc986c6357cacbc90d63726d68ab7196715b
products:
  - Revenue Cloud
---

# Validation Warning

Output representation of the validation warnings grouped by rule name.

## JSON Example

This example shows a validation warning grouped by rule name.


```nolang
{
  "validationWarnings": [
    {
      "ruleName": "Performance Optimization",
      "warnings": [
        {
          "warningCode": "PERFORMANCE_SUBOPTIMAL",
          "warningMessages": []
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`ruleName`|String|Name of the validation rule. For example, `Performance Optimization`.|Big, 66.0|66.0|
|`warnings`|[Warnings](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-warnings-output.md)[]|List of warning code groups for this validation.|Big, 66.0|66.0|

