---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5eec430a7cf3ab1c322c288f6238784c0912ca518833faa7136f9c9ee154a873
title: Rules Application Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-rules-application-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-rules-application-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17bbd75a43d04b20365ab0fe1fc39ec4eb2c62c3cbe1aabc2332b73d98c85fb8
products:
  - Revenue Cloud
---

# Rules Application Error

Output representation of the error details for rules application failure.

## JSON Example

This example shows the rules application error.


```nolang
{
  "errors": [
    {
      "errorCode": "INVALID_ACCOUNT",
      "message": "The specified account does not exist or is not accessible."
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code that indicates the type of error.|Big, 66.0|66.0|
|`message`|String|Message that states the reason for error, if any.|Big, 66.0|66.0|

