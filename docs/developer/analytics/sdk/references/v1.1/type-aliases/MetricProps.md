---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1f90a8a3c6fead514249de5b1b17fbb15e848803c41b3cb3a7a42f290db0691a
title: "Type Alias: MetricProps"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/MetricProps.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/MetricProps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: da0f9bdafcc22528197d99b08670a692b4e15f9a3f57ea7b4f2d8d78b2198bd4
products:
  - Tableau Next
---
# Type Alias: MetricProps

> **MetricProps**: `ComponentProps` & `object`

Defines the additional properties for an AnalyticsMetric component.

**Multi-org Note:** In multi-org scenarios, always specify the `orgUrl` property to indicate which org the metric exists in. The `orgUrl` must be a Lightning URL (e.g., `https://yourorg.lightning.force.com`).

## Type declaration

### borderRadius?

> `optional` **borderRadius**: `string`

The border radius for the metric component.

### comparison?

> `optional` **comparison**: [`ComparisonType`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/ComparisonType.md)

The time comparison type of the metric.

### layout?

> `optional` **layout**: [`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/MetricLayoutAttributes.md)

The layout attributes of the metric visualization.

### range?

> `optional` **range**: [`MetricTimeRange`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/MetricTimeRange.md)

The time range for the metric data.
