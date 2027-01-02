---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5a878911f61fb153f06659571eaed5077eb2cbf8e6c006d420a413dd27c69d94
title: Multi-Root Policy Asynchronous Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/business-apis/responses/connect-responses-policy-async.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-policy-async.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0637eedece12b9bcd59f33a12ba2b26912596f32cd9c27d5e1fa42387b482bc6
products:
  - Insurance
---

# Multi-Root Policy Asynchronous Response

Details of the multi-root policy that's processed asynchronously.

## JSON Example


```nolang
{
  "error": {
    "detail": "Error detail message.",
    "errors": [
      {
        "code": "ERROR_CODE",
        "message": "Error message."
      }
    ],
    "instance": "Instance info",
    "title": "Error Title"
  },
  "jobIdentifier": "08Pxx0000000001EAA"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Error Output](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-error-output.md)|List of errors that occurred during the processing of the API request.|Small, 66.0|66.0|
|`jobIdentifier`|String|ID of the asynchronous job that's generated to process the multi-root policy along with its child policies.|Small, 66.0|66.0|

