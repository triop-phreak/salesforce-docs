---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f45295438670bc4d584763332889189babf349a09b754187c689c1c487735850
title: "Type Alias: MetricTimeRange"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/MetricTimeRange.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/MetricTimeRange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dc598af96474d78ade813bc5e3112eb387b7e762c5adc3bfda62e0f34b0422cc
products:
  - Tableau Next
---
# Type Alias: MetricTimeRange

> **MetricTimeRange**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FilterCondition.md)

Represents the time range filter format used to apply time ranges to metric components.

```typescript
const timeRange: MetricTimeRange = {
  operator: FilterOperator.Between,
  values: ["2023-01-01", "2023-02-02"],
};
```
