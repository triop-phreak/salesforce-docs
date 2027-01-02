---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fc61bf5b287874430d1cc0faaacc9306543a09c83b1c3aaa9556642986b68d38
title: Program Rebate Type Validation Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/sales-cloud/channel-revenue-management/guides/rebates-api/business-apis/responses/connect-responses-program-rebate-type-validation-error-response.md
canonical_url: https://developer.salesforce.com/docs/sales/channel-revenue-management/guide/connect-responses-program-rebate-type-validation-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 117d36ca5cf28ba26766f9d2dab0badc06309fb721d289b6b798bdf461c4dea0
products:
  - Sales Cloud
---

# Program Rebate Type Validation Error Response

Represents error details for program rebate type setup validation.

## JSON Example

```nolang
{
  "errors": [
    {
      "errorCode": "INVALID_API_INPUT",
      "errorMessage": "Please provide a valid program rebate type id."
    }
  ]
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|The code of the error due to which the request failed.|Big, 65.0|65.0|
|`errorMessage`|String|The error message that provides the reason the request failed.|Big, 65.0|65.0|

