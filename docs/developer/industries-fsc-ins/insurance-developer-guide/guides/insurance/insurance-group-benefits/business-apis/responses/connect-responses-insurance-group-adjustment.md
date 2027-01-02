---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: faa6a1d2961312fc4a65775de05f2fb018e274270595593afebfad277545b338
title: Insurance Group Adjustment Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-group-adjustment.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-group-adjustment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 208b1f53bcd76c62c52af49e4d24de2bcd8cf1426aa5d11ffc9f2b2fb36e3f1d
products:
  - Insurance
---

# Insurance Group Adjustment Response

Output representation of the details that are returned after a bulk mid-term adjustment request is accepted. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

## JSON Example


```nolang
{
  "errors": [],
  "requestId": "15U000000000001AAA"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while validating the request or scheduling the asynchronous adjustment job.|Big, 68.0|68.0|
|`requestId`|String|ID of the asynchronous bulk request. Use this ID to track the status of the mid-term adjustment job.|Big, 68.0|68.0|

