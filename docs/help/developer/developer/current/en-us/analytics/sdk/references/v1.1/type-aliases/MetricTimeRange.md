---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa58d8ea323620b83ff683527906c0d43375e26c44c2c36c35c50a294f0de149
title: "Type Alias: MetricTimeRange"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/MetricTimeRange.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/MetricTimeRange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee4ca4301a105aac870ee949007cb76b9a994a72c922a480b329b55052a96945
products:
  - Tableau Next
---
# Type Alias: MetricTimeRange

> **MetricTimeRange**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/FilterCondition.md)

Represents the time range filter format used to apply time ranges to metric components.
```typescript
const timeRange: MetricTimeRange = {
  operator: FilterOperator.Between,
  values: ["2023-01-01", "2023-02-02"]
};
```
