---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a8c2a6175875ab38281c8039147f3355bea7b6332dfdccb40413c041ce9b2186
title: "Type Alias: ComponentVisibility"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/ComponentVisibility.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/ComponentVisibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 023d2d97c38bd284a980e07f9744d0d17c93303c7d95a9421e14e16d65ba24e3
products:
  - Tableau Next
---
# Type Alias: ComponentVisibility

> **ComponentVisibility**: `object`

Required. Represents the visibility configuration for an `AnalyticsMetric` component.

## Type declaration

### chart

> **chart**: `boolean`

Required. Indicates whether the metric chart is visible (`true`) or not (`false`). Default is `true`.

### comparison

> **comparison**: `boolean`

Required. Indicates whether comparison values are visible (`true`) or not (`false`). Default is `true`.

### insights

> **insights**: `boolean`

Required. Indicates whether any related insights or annotations are visible (`true`) or not (`false`). Default is `true`.

### title

> **title**: `boolean`

Required. Indicates whether the metric title is visible (`true`) or not (`false`). Default is `true`.

### value

> **value**: `boolean`

Required. Indicates whether the main metric value is visible (`true`) or not (`false`). Default is `true`.
