---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 334e7de67d17fedeb285395278f570aa802f9605e5b8457b0c2c69e3c54933e6
title: Error Detail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/responses/connect-responses-error-details.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4cee99ad64fa2855d08e145869a888b20a0b4e1087858f3f2560ebf00192187
products:
  - Insurance
---

# Error Detail

Output representation of the error details.

## JSON Example


```nolang
{
  "isSuccess": false,
  "errors": [
    {
      "errorCode": "RESOURCE_NOT_FOUND",
      "message": "Specify a resource and try again."
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`code`|String|Code associated with the error.|Small, 65.0|65.0|
|`message`|String|Message for the error.|Small, 65.0|65.0|

