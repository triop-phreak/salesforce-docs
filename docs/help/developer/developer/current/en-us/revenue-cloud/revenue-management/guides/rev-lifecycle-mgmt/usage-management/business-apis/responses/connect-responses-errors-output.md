---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 51ca2a0724fd4be48320da7ac436e279b65a4bf4386aaa8c93ccaaa074a1aa1b
title: Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/usage-management/business-apis/responses/connect-responses-errors-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-errors-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6343e09b7580a37c64a7dd9932c824fc636d4e589af9574657cd620d0dbfab19
products:
  - Revenue Cloud
---

# Errors

Output representation of the group of error messages with the same error code.

## JSON Example

This example shows a group of error messages with the same error code.


```nolang
{
  "errors": [
    {
      "errorCode": "EFFECTIVITY_MISMATCH",
      "errorMessages": [
        {
          "errorMessage": "PUR and RCE effective date ranges must have overlap for proper rating functionality",
          "errorDetails": []
        }
      ]
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Standardized error code. For example, `EFFECTIVITY_MISMATCH`.|Big, 66.0|66.0|
|`errorMessages`|[Error Message](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-error-message-output.md)[]|List of error messages for records that failed with this error code.|Big, 66.0|66.0|

