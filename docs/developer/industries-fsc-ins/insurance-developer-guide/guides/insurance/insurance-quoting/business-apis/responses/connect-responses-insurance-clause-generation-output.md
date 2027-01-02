---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a3454b0d03f76120eaee46810a3914503d00c0b48f4fa480feb3b3522234e3d
title: Product Clause Generation Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-clause-generation-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-clause-generation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2d790ebc48174261e9e356a1957c137752b8cc2fa0ea609d3cee4cdc51393af
products:
  - Insurance
---

# Product Clause Generation Details

Output representation of the details for a clause generation request.

## JSON Example


```nolang
{
  "success": true,
  "asyncBulkRequestId": "750xx0000000001AAA",
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`asyncBulk​RequestId`|String|Asynchronous bulk request ID for tracking the clause generation process.|Big, 65.0|65.0|
|`errors`|[Product Clause Error[]](connect-responses-insurance-product-clause-error.md)|List of errors that occurred during processing.|Big, 65.0|65.0|
|`success`|Boolean|Indicates whether the operation is successful (`true`) or not (`false`).|Big, 65.0|65.0|

