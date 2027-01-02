---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d6343654b1723c8531132fff221c65a946b188721f2082afde7047347075f85
title: "Type Alias: MetricProps"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/MetricProps.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/MetricProps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b988b7b19d6938edfda3e297de3d4559532f742a7ead2a79d505066d35ace848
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

> `optional` **comparison**: [`ComparisonType`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/ComparisonType.md)

The time comparison type of the metric.

### layout?

> `optional` **layout**: [`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/MetricLayoutAttributes.md)

The layout attributes of the metric visualization.

### range?

> `optional` **range**: [`MetricTimeRange`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/MetricTimeRange.md)

The time range for the metric data.
