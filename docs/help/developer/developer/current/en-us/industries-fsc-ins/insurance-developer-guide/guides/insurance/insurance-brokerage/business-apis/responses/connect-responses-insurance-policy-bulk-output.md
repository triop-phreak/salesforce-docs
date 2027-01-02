---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4d3080217d03daee0d668bdda76be8707db52156b80bf1bab2c4d2bd623525bd
title: Insurance Policy Bulk Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/business-apis/responses/connect-responses-insurance-policy-bulk-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-policy-bulk-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5b6b50d9768c31f53a2c50b9b68272a077fea965c8ff3d7e98837c1fe6cb82b9
products:
  - Insurance
---

# Insurance Policy Bulk Response

Output representation for bulk policy lifecycle operations.

## JSON Example

This example shows a sample success response.


```nolang
{
    "status": "Success",
    "message": "Request was submitted."
}
```

This example shows a sample error response.


```nolang
{
  "status": "Failure",
  "message": "We couldn't submit this request. Contact your Salesforce admin for help or try again in a bit.",
  "errors": [
    {
      "code": "<errorCode>",
      "message": "<detail>"
    }
  ]
}

```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Response](https://developer.salesforce.com/docs/platform/connect-rest-api/guide/connect_error_responses.html)|List of errors encountered during the processing of the API request.|Small, 63.0|63.0|
|`message`|String|Status message of the API execution.|Small, 63.0|63.0|
|`status`|String|Status of the API execution. Valid values are:<ul><li>`Success`</li><li>`Fail`</li></ul>|Small, 63.0|63.0|

