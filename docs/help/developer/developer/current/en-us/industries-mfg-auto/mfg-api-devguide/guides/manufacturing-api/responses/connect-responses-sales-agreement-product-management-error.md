---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9df1e98be1a24556c5da666c3792b63fac6df5e77f3b1081bfc4e07c89a2a576
title: Sales Agreement Product Management Error Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/responses/connect-responses-sales-agreement-product-management-error.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/connect-responses-sales-agreement-product-management-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a34a18b0e0e4a7447d5b7e25c721bb981847d49fd634be5f2232e7b7194a094
products:
  - Manufacturing
---

# Sales Agreement Product Management Error Details

Output representation of an error returned for a sales agreement product request.

## JSON Example


```nolang
{
  "code": "INTERNAL_ERROR",
  "message": "We couldn't fetch the pricing information. Ask your Salesforce admin for help."
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|The code of the error due to which the request failed.|Small, 60.0|60.0|
|`message`|String|The message explaining why the request failed.|Small, 60.0|60.0|

