---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b8a45a7ddef342b1e107af7c20b5e9aae15769c38c3eab321a8c22378c3739e
title: Insurance Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-error-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0d1bc85180e724d582a0ec5c7495b867c591a840560efc09296673770282cc7a
products:
  - Insurance
---

# Insurance Error

Output representation for an error that occurred during a census management operation.

## JSON Example


```nolang
{
  "code": "RESOURCE_NOT_FOUND",
  "message": "The requested resource does not exist",
  "additionalInfo": {
    "memberId": "0r6RM0000000h1pYAA"
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additionalInfo`|Map|Map of additional details about the error, such as the ID of the record that caused the failure.|Small, 65.0|65.0|
|`code`|String|Error code.|Small, 65.0|65.0|
|`message`|String|Error message.|Small, 65.0|65.0|

