---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ead4da18b0dd2902c680831d4b73b9eb014a83c4dde92e04393665ba75380589
title: "Type Alias: MetricTimeRange"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/MetricTimeRange.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/MetricTimeRange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4387ad9f673dee7f49e60fcc7a39211fae95a6c5515531638bf37d7454b24f6b
products:
  - Tableau Next
---
# Type Alias: MetricTimeRange

> **MetricTimeRange**: [`FilterCondition`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/FilterCondition.md)

Represents the time range filter format used to apply time ranges to metric components.
```typescript
const timeRange: MetricTimeRange = {
  operator: FilterOperator.Between,
  values: ["2023-01-01", "2023-02-02"]
};
```
