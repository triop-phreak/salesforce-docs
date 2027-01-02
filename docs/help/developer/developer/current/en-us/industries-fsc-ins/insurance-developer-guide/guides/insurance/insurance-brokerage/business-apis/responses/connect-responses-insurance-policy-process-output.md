---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: eaa279715250019d7e15b8eeb04eba34488b6b9f26cbf76ec5a87f33a48345e9
title: Insurance Policy Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-insurance-policy-process-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-policy-process-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e9c89cc275870e49298afd64a2c3ee56b6bd3bc1b2d72c7c6096d9a72a555a27
products:
  - Insurance
---

# Insurance Policy Process

Output representation details of the renewed policy.

## JSON Example

This example shows a sample success response.


```nolang
{
    "errors": [{ "code": "", "message": "" }],
    "status": "Success",
    "policyId": "testId",
    "message": "policy renewed successfully."
}
```

This example shows a sample error response.


```nolang
{
    "errors": [{ "code": "", "message": "" }],
    "status": "Fail",
    "policyId": "",
    "message": "error message."
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`policyId`|String|ID of the renewed policy.|Small, 63.0|63.0|

