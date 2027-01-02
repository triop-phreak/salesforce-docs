---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 155d2644c7b47776a03795f21d53ba3a82217697c5fc51c2be1446a02ef39ec0
title: Sequence Policy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-sequence-policy-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sequence-policy-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d21b9f68541d63819e2093b6b06130dd61781c20a805c35d838f3d9dff693302
products:
  - Revenue Cloud
---

# Sequence Policy

Output representation that shows the status of the assigned sequence pattern values.

## JSON Example

This example shows a sample successful response.


```nolang
{
  "error": null,
  "isSuccess": true,
  "sequencePolicyId": "1Vdxx0000000GRNAA2"
}
```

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
|`error`|[Sequence Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sequence-error-output.md)[]|Details of any error that encountered during the processing of the API request.|Big, 65.0|65.0|
|`isSuccess`|Boolean|Indicates whether the sequence policy is generated (`true`) or not (`false`).|Big, 65.0|65.0|
|`sequencePolicyId`|String|ID of the sequence policy.|Big, 65.0|65.0|

