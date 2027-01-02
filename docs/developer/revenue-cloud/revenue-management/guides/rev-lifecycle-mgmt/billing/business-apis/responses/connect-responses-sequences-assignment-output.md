---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e724a889125eb549cd0d52a86c7a5400c422818e896480f9fe1c0f298b80b82
title: Sequences Assignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-sequences-assignment-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sequences-assignment-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9ecdaf64e8e45576f38f342daa550f1c3dd64bbb3e081d5782e055813a1d6698
products:
  - Revenue Cloud
---

# Sequences Assignment

Output representation with the status of the assigned sequence pattern values.

## JSON Example

This example shows a sample successful response.


```nolang
{
  "errors": null,
  "sequencesAssignment": [
    {
      "errors": null,
      "isSuccess": true,
      "sequencePatternValue": "INV-1234-2025-04-12-001",
      "targetObjectId": "3ttxx000000085dAAA"
    }
  ],
  "status": "Success"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Sequence Error](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sequence-error-output.md)[]|Error encountered during the processing of the API request.|Big, 65.0|65.0|
|`sequencesAssignment`|[Sequences Assignment Result](https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sequences-assignment-result-output.md)[]|Details of the sequence pattern values assignment.|Big, 65.0|65.0|
|`status`|String|Status of the sequence policy assignment. Valid values are `PartialSuccess`, `Success`, or `Failed`.|Big, 65.0|65.0|

