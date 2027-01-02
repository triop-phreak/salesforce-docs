---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1de8e0acba8307efe1cd7684175e83a2b399242a1d5df64ac1d1b61e376db1c8
title: "Type Alias: MetricTimeRange"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/MetricTimeRange.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/MetricTimeRange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b9352b1f8b3072cb44492a245ae69848ab3a10d8283681b708c097595edb7fb
products:
  - Tableau Next
---
# Type Alias: MetricTimeRange

> **MetricTimeRange**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FilterCondition.md)

Represents the time range filter format used to apply time ranges to metric components.
```typescript
const timeRange: MetricTimeRange = {
  operator: FilterOperator.Between,
  values: ["2023-01-01", "2023-02-02"]
};
```
