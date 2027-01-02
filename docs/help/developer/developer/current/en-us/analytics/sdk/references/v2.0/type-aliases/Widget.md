---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9d30c575a40ce6c08af16999af05df2e05178256bdcf7ff2a144295a9d690313
title: "Type Alias: Widget"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/Widget.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Widget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 60ee68c9977b856bee4f9dc5e71b1a2cdffc74b3c8136b6a823d7d5d9706e08d
products:
  - Tableau Next
---
# Type Alias: Widget

> **Widget**: `object`

Represents a dashboard widget.

## Type declaration

### actions?

> `optional` **actions**: [`Action`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Action.md)[]

A list of actions for the widget.

### colspan?

> `optional` **colspan**: `number`

The column span for the widget.

### column?

> `optional` **column**: `number`

The column number for the widget.

### id

> **id**: `string`

Required. The Id of the widget.

### label?

> `optional` **label**: `string`

The label for the widget.

### name

> **name**: `string`

Required. The name for the widget.

### parameters?

> `optional` **parameters**: [`WidgetParameters`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/WidgetParameters.md)

A list of parameters for the widget.

### row?

> `optional` **row**: `number`

The row number for the widget.

### rowspan?

> `optional` **rowspan**: `number`

The row span for the widget.

### source?

> `optional` **source**: [`Source`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Source.md)

The data source for the widget.

### type

> **type**: `string`

Required. The type of the widget.
