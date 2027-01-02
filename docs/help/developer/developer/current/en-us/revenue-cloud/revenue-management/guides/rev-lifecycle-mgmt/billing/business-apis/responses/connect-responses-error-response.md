---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c10d52c5e89bf76b280513c12e607b43edb84c5376d1d6214737350bea7a22a9
title: Error Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-error-response.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-error-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5542e9429eba2557a9f09ff8dd96e39b3e8b88fd2cc7ec8edcfbe9dde791fb3e
products:
  - Revenue Cloud
---

# Error Response

Output representation of the error details encountered during the API request.

## JSON Example

This example shows a sample error response.


```nolang
{
  "errors": [
    {
      "errorCode": "INVALID_STATUS",
      "message": "CreditMemo 50gxx00000000XtAAI is not in the Posted status."
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code that indicates the type of error.|Big, 66.0|66.0|
|`message`|String|Message stating the reason for error, if any.|Big, 66.0|66.0|

