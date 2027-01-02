---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ee76f69427b23897d17ed859c9e38cbabee4141d919d0f720c43ae1c1e4494a
title: "Type Alias: MetricProps"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/MetricProps.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/MetricProps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3985b569cfcb537c6987ab36de4f2b72b41d1d2b170d18d96872a075c25404c7
products:
  - Tableau Next
---
# Type Alias: MetricProps

> **MetricProps**: `ComponentProps` & `object`

Defines the additional properties for an `AnalyticsMetric` component.

In multi org scenarios, always specify the `orgUrl` property to indicate which org the metric exists in. The `orgUrl` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

## Type declaration

### borderRadius?

> `optional` **borderRadius**: `string`

The border radius for the metric component.

### comparison?

> `optional` **comparison**: [`ComparisonType`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/ComparisonType.md)

The time comparison type of the metric.

### isSubmetric?

> `optional` **isSubmetric**: `boolean`

Indicates whether the metric is a submetric (`true`) or not (`false`). Default is `false`.

### layout?

> `optional` **layout**: [`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/MetricLayoutAttributes.md)

The layout attributes of the metric visualization.

### range?

> `optional` **range**: [`MetricTimeRange`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/MetricTimeRange.md)

The time range for the metric data.
