---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 25325e6ff92d205a3a6118c803e93b86a52c90205983d18c1c7245054e804630
title: Group Census Deep Clone Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-group-census-deep-clone.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-group-census-deep-clone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 88a4a8ba34f1d6b1eb99895d55bc5554506baa9075b3e1fe77177d476d4d2d01
products:
  - Insurance
---

# Group Census Deep Clone Response

Output representation of the details that are returned after a group census deep-clone request is processed. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

## JSON Example

This is a sample success response.


```nolang
{
  "errors": [],
  "requestId": "15USB000007EXbB2AW"
}
```

This is a sample response with errors.


```nolang
{
  "errors": [
    {
      "code": "SF-INS-GB-00102",
      "message": "The source Group Census record 0rfSB0000004aCvYAI doesn't exist or isn't accessible."
    }
  ]
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while validating the request or scheduling the asynchronous deep-clone job. An empty list indicates that the job is processed successfully.|Big, 68.0|68.0|
|`requestId`|String|ID of the asynchronous deep-clone request. Use this ID to track the status and results of the job.|Big, 68.0|68.0|

