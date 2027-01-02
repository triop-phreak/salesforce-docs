---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e4bf264efae6e09d26efbb04af5d678a404132bfd59e7753267653542a05f33
title: On-Demand Document Generation Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-on-demand-doc-gen-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-on-demand-doc-gen-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51397823dabb1c6743ed8ca2b777b965b67e65296229957dec817eaf3b805ee9
products:
  - Revenue Cloud
---

# On-Demand Document Generation Response

Output representation of the details of the generated document along with error response.

## JSON Example


```nolang
{
  "requestIdentifier": "aad8ee2d-d94d-4760-8759-a2c5d63ce6db",
  "isSuccess": true,
  "details": {
    "documentEntityId": "1BBSM00000003KT4AY",
    "documentGenerationProcessId": "0nnSM00000009jFYAQ",
    "documentTitle": "DOC-000000197",
    "existingDocumentId": "069SM000002PYQLYA4",
    "recordId": "3ttSM0000000o58YAA",
    "documentTemplateId": "0694x000000XyzABC"
  },
  "errors": []
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`details`|[Document Details](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-document-details-output.md)[]|Details of the generated document.|Big, 66.0|66.0|
|`errors`|[Error Response](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-error-response.md)[]|Error details of any issues encountered during the enqueue operation.|Big, 66.0|66.0|
|`isSuccess`|Boolean|Status of the enqueuing PDF generation task.|Big, 66.0|66.0|
|`requestIdentifier`|String|Unique request identifier that's used to poll the asynchronous request.|Big, 66.0|66.0|

