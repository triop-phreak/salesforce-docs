---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7c7aceb10a5d868a17d7b46d86445d3867b124c17a5171b975b18012efa59e2
title: Propagate Store Assortment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_propagate_store_assortment_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_propagate_store_assortment_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f87d48a0adf5e9cb5b77eec0eee866d75baecba3a1d72d111fc6fb7b700ba1fc
products:
  - Consumer Goods
---
# Propagate Store Assortment

Output representation of the propagate store assortment operation.

## JSON Example

```
{
  "isSuccess": true,
  "insertedAssortmentCount": 3,
  "updatedAssortmentCount": 1,
  "deletedAssortmentCount": 0,
  "failedCount": 0,
  "failedRecords": []
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`isSuccess`|Boolean|Specifies whether every submitted account was processed successfully.|68.0|
|`insertedAssortmentCount`|Integer|Specifies the number of store assortment records created.|68.0|
|`updatedAssortmentCount`|Integer|Specifies the number of store assortment records whose date window was updated.|68.0|
|`deletedAssortmentCount`|Integer|Specifies the number of store assortment records deleted.|68.0|
|`failedCount`|Integer|Specifies the number of submitted accounts that failed to process.|68.0|
|`failedRecords`|[Propagate Store Assortment Failed Record](https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_propagate_store_assortment_failed_record.md)[]|Provides details of accounts that failed to process. It is empty when isSuccess is true.|68.0|
