---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb3d35c724530579d2cf7e5fe2cb209bff67afe214648e280c4215fae6351680
title: Sequence Gap Reconciliation Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-sequence-gap-reconciliation-error-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sequence-gap-reconciliation-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: afcec67a73d05ad03773736f6c1925073bfb99d0c61a4dfd868e32c87786543b
products:
  - Revenue Cloud
---

# Sequence Gap Reconciliation Error

Output representation of the errors encountered during the processing of the API request.

## JSON Example

This example shows a sample error response.


```nolang
{
  "jobId": "",
  "sequencePolicyIds": [
    "1vdxx0000000abc",
    "1vdxx0000000def"
  ],
  "targetObjects": [
    "Invoice"
  ],
  "status": "NotSubmitted",
  "submittedAt": "",
  "error": {
    "errorCode": "INVALID_INPUT",
    "message": "Specify a value for either sequencePolicyIds or targetObjects."
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error​Code`|String|Code for the resultant error.|Big, 65.0|65.0|
|`error​Message`|String|Error message for the resultant error.|Big, 65.0|65.0|

