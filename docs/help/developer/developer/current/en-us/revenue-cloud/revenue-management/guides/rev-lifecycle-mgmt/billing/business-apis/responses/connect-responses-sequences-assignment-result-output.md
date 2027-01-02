---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 644d0ef24830cf666638e08f1a52236bf85bb3c64d06883f991cb3092d39cb14
title: Sequences Assignment Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-sequences-assignment-result-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-sequences-assignment-result-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 18c4f3e255f25dc79705bc1d65d8392302b85a8379c58c8757b5882928c96fde
products:
  - Revenue Cloud
---

# Sequences Assignment Result

Output representation of the details of the assigned sequence values to target objects.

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
|`isSuccess`|Boolean|Indicates whether the sequence pattern value is assigned (`true`) or not (`false`).|Big, 65.0|65.0|
|`sequencePatternValue`|String|Sequence pattern value assigned to the target object.|Big, 65.0|65.0|
|`sequencePolicyId`|String|ID of the sequence policy assigned to the target object.|Big, 65.0|65.0|
|`targetObjectId`|String|Record to which the sequence pattern value is assigned.|Big, 65.0|65.0|

