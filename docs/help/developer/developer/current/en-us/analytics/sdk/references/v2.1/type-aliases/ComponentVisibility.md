---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5891af30b1a5e114e69b341d974b400ef40bb27d5683f78cedf266b3995f80e7
title: "Type Alias: ComponentVisibility"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/ComponentVisibility.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/ComponentVisibility.html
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
