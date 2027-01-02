---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b388855793a046f3b7ed3136fbbad67a16f85a430309dc0f6b650d6f43aaa68
title: Warnings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-warnings-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-warnings-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9247b9735fb7a3052eb4effa6cbe7f75eec5bffdaf02535f34fbcbe39e53cbac
products:
  - Revenue Cloud
---

# Warnings

Output representation of a group of warning messages with the same warning code.

## JSON Example

This example shows a group of warning messages with the same warning code.


```nolang
{
  "warnings": [
    {
      "warningCode": "PERFORMANCE_SUBOPTIMAL",
      "warningMessages": [
        {
          "warningMessage": "PUR and RCE date ranges could be optimized for better performance",
          "warningDetails": []
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`warningCode`|String|Standardized warning code. For example, `PERFORMANCE_SUBOPTIMA` L.|Big, 66.0|66.0|
|`warningMessages`|[Warning Message](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-warning-message-output.md)[]|List of warning messages for records that triggered with this warning.|Big, 66.0|66.0|

