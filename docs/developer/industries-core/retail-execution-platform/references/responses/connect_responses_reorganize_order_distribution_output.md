---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 610a71acccff08d34fde61010fd4925373d7cd2f027e6e5515940f8aacc445b9
title: Reorganize Order Distribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_reorganize_order_distribution_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_reorganize_order_distribution_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57eabac34c426aadbbf48ec97e89df45d935128470a13fa4f861e8bdd5fa6673
products:
  - Consumer Goods
---
# Reorganize Order Distribution

Output representation of the reorganize order distribution operation.

## JSON Example

```
{
  "isSuccess": true,
  "updatedCount": 2,
  "failedCount": 0,
  "failedRecords": []
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isSuccess`|Boolean|Specifies whether every submitted account was processed successfully.|68.0|
|`updatedCount`|Integer|Specifies the number of orders marked non-distribution-relevant.|68.0|
|`failedCount`|Integer|Specifies the number of submitted accounts that failed to process.|68.0|
|`failedRecords`|[Reorganize Order Distribution Failed Record](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_reorg_order_dstr_failed_record.md)[]|Provides details of accounts that failed to process. It is empty when isSuccess is true.|68.0|
