---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1adc8a88067a5f4ba8660b925aca34d02efc009fc4debfe652ebdb0b1ef5bdcf
title: Group Enrollment Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-group-enrollment-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-group-enrollment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 381065191d443643f22ae7abe8d476fe636b4af5b06c4682196dae1385d71836
products:
  - Insurance
---

# Group Enrollment Response

Output representation for the Group Enrollment API. Returns the asynchronous request ID for the bulk enrollment job, along with any errors that occurred before the job was scheduled.

## JSON Example


```nolang
{
  "errors": [],
  "requestId": "a01RM0000004Hl1YAE"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Insurance Error](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while validating the request or scheduling the asynchronous group enrollment job. An empty list indicates that the job was scheduled successfully; per-member processing errors are reported by the asynchronous job itself, not in this response.|Small, 65.0|65.0|
|`requestId`|String|ID of the asynchronous bulk enrollment request. Use this ID to track the status of the group enrollment job.|Small, 65.0|65.0|

