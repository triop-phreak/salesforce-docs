---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c04a5f062c4484926f89b04002c37560eb23b33339eabd98ee0799cd2916d512
title: Sequence Gap Reconciliation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-sequence-gap-reconciliation-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sequence-gap-reconciliation-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 21f764138c70b397d8f46823da8f698decba98f13c945c2e35ecf1b246d166f8
products:
  - Revenue Cloud
---

# Sequence Gap Reconciliation

Output representation of the details of the sequence gap reconciliation.

## JSON Example

This example shows a sample successful response.


```nolang
{
  "jobId": "0B1xx0000006P12",
  "sequencePolicyIds": [
    "1vdxx0000000uyr",
    "1vdxx0000000lrf"
  ],
  "targetObjects": [
    "Invoice"
  ],
  "status": "Submitted",
  "submittedAt": "2025-06-05T09:12:28Z",
  "error": {}
}
```

This example shows a sample error response for an invalid input.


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
    "message": "Missing required field in the request."
  }
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`error`|[Sequence Gap Reconciliation Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sequence-gap-reconciliation-error-output.md)[]|List of errors encountered during the processing of the API request.|Big, 65.0|65.0|
|`jobId`|String|Unique identifier assigned to the sequence gap reconciliation asynchronous process.|Big, 65.0|65.0|
|`sequence​PolicyIds`|String[]|List of IDs of the sequence policies.|Big, 65.0|65.0|
|`status`|String|Status of the sequence gap reconciliation API request. Valid values are `Submitted` or `NotSubmitted`.|Big, 65.0|65.0|
|`submitted​At`|String|Date and time when the reconciliation request was submitted to the async job.|Big, 65.0|65.0|
|`target​Objects`|String[]|List of objects to which the policies are applied.|Big, 65.0|65.0|

