---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b7ada14b3a256fc9ce70af58d95f6dd24d6109132db04f3d2e84512889c80be
title: "Type Alias: MetricProps"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/MetricProps.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/MetricProps.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ab7d058aa5668a23cbd2769108fb53b21b2d487d4ea3f8d3588f513369c20d16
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

> `optional` **comparison**: [`ComparisonType`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/ComparisonType.md)

The time comparison type of the metric.

### layout?

> `optional` **layout**: [`MetricLayoutAttributes`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/MetricLayoutAttributes.md)

The layout attributes of the metric visualization.

### range?

> `optional` **range**: [`MetricTimeRange`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/MetricTimeRange.md)

The time range for the metric data.
