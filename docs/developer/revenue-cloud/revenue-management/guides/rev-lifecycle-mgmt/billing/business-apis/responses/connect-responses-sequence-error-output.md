---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 50cb10f179b048cf8ff03f6ce53b87b0d2ae20058441321bfac882f93f99f18e
title: Sequence Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-sequence-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sequence-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b2ef0396e0fb53a3ee53996616e98f20de664c83da1b012240985ae413c902e
products:
  - Revenue Cloud
---

# Sequence Error

Output representation of the error response that's associated with a request to create or update a sequence policy, or assign sequences.

## JSON Example

This example shows a sample error response.


```nolang
{
  "error": {
    "errorCode": "INVALID_INPUT",
    "message": "Specify a valid selectionLogic."
  },
  "isSuccess": false,
  "sequencePolicyId": null
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errorCode`|String|Code for the resultant error.|Big, 65.0|65.0|
|`message`|String|Error message for the resultant error.|Big, 65.0|65.0|

