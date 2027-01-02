---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 07beea445398d7e1d31f90570d96f43a76db531fa183e76468d7a411d719c8e9
title: Group Census Field Mapping Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-group-census-field-mapping.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-group-census-field-mapping.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1208e9f52f3033865aa9b3fccd542c7275b18befea84a58c91f9713641a3e771
products:
  - Insurance
---

# Group Census Field Mapping Response

Output representation of the details that are returned after a group census field-mapping request is accepted. The response includes the asynchronous request ID and any errors that occurred while validating or scheduling the job.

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
|`errors`|[Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while validating the request or scheduling the asynchronous field-mapping job. An empty list indicates that the job was scheduled successfully.|Big, 68.0|68.0|
|`requestId`|String|ID of the asynchronous bulk request. Use this ID to track the status and results of the field-mapping job.|Big, 68.0|68.0|

