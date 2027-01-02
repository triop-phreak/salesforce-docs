---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfd9194b1169b7665210382d9f2eb04f47e79fefc6ff5ecbc4483cc348a56c2a
title: Insurance Policy Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-insurance-policy-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-policy-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8b5d565d93bfd648e1d1f33a84d82a6375e45dc37189931f3121be3893c10d4f
products:
  - Insurance
---

# Insurance Policy Response

Output representation for the details of the insurance policy prorate and rollup operations.

## JSON Example


```nolang
{
  "errors": [],
  "message": "Proration Successful"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response []](https://developer.salesforce.com/docs/atlas.en-us.chatterapi.meta/chatterapi/connect_responses_error_response.htm)|List of errors that are encountered during the operation. If the operation is successful, this list is empty.|Small, 67.0|67.0|
|`message`|String|A text message that summarizes the result of the operation.|Small, 67.0|67.0|

