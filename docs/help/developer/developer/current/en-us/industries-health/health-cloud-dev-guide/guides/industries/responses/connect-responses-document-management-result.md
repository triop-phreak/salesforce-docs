---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9ef3010c08c70f8f4ba408024ed406a76efe32c139df094a1357a9284751a4b1
title: Document Management Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/industries/responses/connect-responses-document-management-result.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-document-management-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7599b59fe14a762d1afedcb25ca8ae9432815da20d899351f4a58d212cb578e2
products:
  - Life Sciences
---

# Document Management Result

Output representation of the document split request.

## JSON Example

Example of a success response:


```nolang
{
  "contentDocumentId": "069xx0000004D1sAAE",
  "isSuccess": true
}
```

Example of an error response:


```nolang
{
  "error": {
    "code": "INVALID_INPUT",
    "message": "The ReceivedDocument field doesn’t exist in the specified DocumentChecklistItem object."
  },
  "isSuccess": false
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contentDocumentId`|String|The ID of the content document that is created after the request is successful.|Small, 55.0|55.0|
|`error`|[Error Response Output](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-errors-response.md)|Error representation.|Small, 55.0|55.0|
|`isSuccess`|Boolean|Indicates whether the document split request is successful (`true`) or not (`false`).|Small, 55.0|55.0|

