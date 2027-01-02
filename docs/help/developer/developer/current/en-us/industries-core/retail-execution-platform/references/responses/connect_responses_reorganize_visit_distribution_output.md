---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e09ecf224ea3a1c8dcd26f18e76bdf57a4b08763bbd5ba2be7e3027897c3cb0
title: Reorganize Visit Distribution
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_reorganize_visit_distribution_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_reorganize_visit_distribution_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ed9bcc94a8b52cf79d16c60a2e2b29512d92ab7867a59ca6789407ac6849bd2
products:
  - Consumer Goods
---
# Reorganize Visit Distribution

Output representation of the reorganize visit distribution operation.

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
|`updatedCount`|Integer|Specifies the number of visits marked non-distribution-relevant.|68.0|
|`failedCount`|Integer|Specifies the number of submitted accounts that failed to process.|68.0|
|`failedRecords`|[Reorganize Visit Distribution Failed Record](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_reorg_visit_dstr_failed_record.md)[]|Provides details of accounts that failed to process. Empty when isSuccess is true.|68.0|
