---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80e659cdf46c3db99606bdc8212a49462835e592d2c61e5f9d993baab6d7d4f6
title: Flatten Account Internal Organization Unit Hierarchy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_flatten_account_iou_hierarchy_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_flatten_account_iou_hierarchy_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68154fc89e25d0e45adde7e711d45af35fead502c11ec6b4936bf1ad8861b39a
products:
  - Consumer Goods
---
# Flatten Account Internal Organization Unit Hierarchy

Output representation of the flatten account IOU hierarchy operation.

## JSON Example

```
{
  "isSuccess": true,
  "submittedCount": 1,
  "failedCount": 0,
  "failedRecords": []
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isSuccess`|Boolean|Specifies whether every submitted account was processed successfully.|68.0|
|`submittedCount`|Integer|Specifies the number of accounts submitted in the request.|68.0|
|`failedCount`|Integer|Specifies the number of submitted accounts that failed to process.|68.0|
|`failedRecords`|[Flatten Account IOU Hierarchy Failed Record](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_flatten_account_iou_failed_record.md)[]|Provides details of accounts that failed to process. Empty when isSuccess is true.|68.0|
