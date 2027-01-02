---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86befc0e86f5743dfb7d97cf3ceb4619632515b22887f7176d953edf6192b89e
title: Insurance Group Endorsement Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-group-endorsement.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-group-endorsement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3278042ac2dea8224efb713f3dd9572b12a7965392ca7eabc58275fc4de3a202
products:
  - Insurance
---

# Insurance Group Endorsement Response

Output representation of the details that are returned after a request to apply mid-term contract adjustments to member policies is accepted. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

## JSON Example


```nolang
{
  "errors": [],
  "requestId": "0jKSG0000000abc1AA"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors with a message and an error code that occurred while validating the request or scheduling the asynchronous job.|Big, 68.0|68.0|
|`requestId`|String|ID of the asynchronous job request that updates member policies. Use this ID to track the status of the job.|Big, 68.0|68.0|

