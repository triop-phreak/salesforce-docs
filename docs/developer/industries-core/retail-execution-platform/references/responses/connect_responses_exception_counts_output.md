---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a1d4258d4cbc9500e88ed6f2d0aa69f6df4b89ca689a38e305dc9adf141c293
title: Exception Counts Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_exception_counts_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_exception_counts_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 218b5fb214bfd773422876f5fceff182ad9d9edbce02afe06feabec546aa596b
products:
  - Consumer Goods
---
# Exception Counts Output

Output representation of the survey exception counts for a visit.

## JSON Example

```
{
  "distribution": 2,
  "outOfStock": 1,
  "facing": 0,
  "price": 3
}
```

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`distribution`|Integer|Number of distribution exceptions.|68.0|
|`outOfStock`|Integer|Number of out-of-stock exceptions.|68.0|
|`facing`|Integer|Number of facing exceptions.|68.0|
|`price`|Integer|Number of price exceptions.|68.0|
