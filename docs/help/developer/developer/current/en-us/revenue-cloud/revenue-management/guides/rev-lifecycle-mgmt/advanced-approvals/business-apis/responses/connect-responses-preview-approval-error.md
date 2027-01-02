---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d700e986e8a0665a7f9d68bf58fcce6036ae653c2794fb549560ac88f946eaa7
title: Preview Approval Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/advanced-approvals/business-apis/responses/connect-responses-preview-approval-error.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-preview-approval-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fb9ac90fa965b08f8e0edc46dcf711e9a83b5b89ee4856ae30fcd7be43ecb04
products:
  - Revenue Cloud
---

# Preview Approval Error

Output representation of the error details associated with the Preview Approval API.

## JSON Example

This example shows a sample error scenario.


```nolang
{
  "approvalChainItems": [],
  "error": {
    "correlationId": "0Q0DU0000005HZC0A2",
    "errorCode": "[xmlrpc=-1, statusCode=INVALID_API_INPUT, exceptionCode=null, scope=PublicApi, http=400]",
    "errorMessage": "Looks like the flow associated with this approval workflow for the current record isn't active. Activate the flow and try again.",
    "source": "PreviewApprovalDataProcessingException"
  },
  "status": "Failure"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`correlationId`|String|Unique token to track and associate related events or transactions across different components of the application. If unspecified, a Universally Unique Identifier (UUID) is generated.|Small, 65.0|65.0|
|`errorCode`|String|Code for the resultant error.|Small, 65.0|65.0|
|`errorMessage`|String|Error message for the resultant error.|Small, 65.0|65.0|
|`source`|String|Details about the source of the error.|Small, 65.0|65.0|

