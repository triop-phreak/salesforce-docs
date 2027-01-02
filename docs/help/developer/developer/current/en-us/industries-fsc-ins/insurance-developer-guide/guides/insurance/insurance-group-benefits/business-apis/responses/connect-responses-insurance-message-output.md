---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d47e51e06d9a76ece45f8f3587ff791dcf7f1e937a7cb710d9648e7709403f97
title: Insurance Message Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-message-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-message-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1a15774301587b01c7b0421111fb09ed2cf051c519f6ba72dd2246f307030ae9
products:
  - Insurance
---

# Insurance Message Output

Output representation of an insurance message, which can be informational or an error.

## JSON Example


```nolang
{
  "message": "Plan is eligible for this member.",
  "type": "Info"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`message`|String|Content of the message.|Small, 65.0|65.0|
|`type`|String|Type of message, such as `Info` or `Error`.|Small, 65.0|65.0|

