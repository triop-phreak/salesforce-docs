---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05129a39a6be911d5aeacba926fc4db3e552d94fbe3cd1741ab81c62c56f4360
title: Insurance Group Renewal Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-group-renewal.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-group-renewal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 355101215c77219b2ec43e3700449910e7b66182b6f25cf4c58ffb685137816c
products:
  - Insurance
---

# Insurance Group Renewal Response

Output representation of the details that are returned after a request to renew member policies is accepted. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

## JSON Example


```nolang
{
  "errors": [],
  "requestId": "0jKSG0000000abc1AA"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while validating the request or scheduling the asynchronous renewal job.|Big, 68.0|68.0|
|`requestId`|String|ID of the asynchronous bulk request to renew member policies of a group census. Use this ID to track the status of the job.|Big, 68.0|68.0|

