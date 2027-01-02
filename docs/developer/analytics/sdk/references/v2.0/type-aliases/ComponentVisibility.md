---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 255f476679b8621558eab0fa1eb4a051bb59fde103e72b05e0fc2036d29a2f3a
title: "Type Alias: ComponentVisibility"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/ComponentVisibility.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/ComponentVisibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25d08057e3b9997ae160f85953e9dcf33810d60c13dc9bc937afe7f6e19718c8
products:
  - Tableau Next
---
# Type Alias: ComponentVisibility

> **ComponentVisibility**: `object`

Required. Represents the visibility configuration for an AnalyticsMetric component.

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
