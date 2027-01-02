---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2a93625eb6f6d791831d4e2776f8baa68e98b3b609081c6769ed48ca8fde206b
title: "Type Alias: Widget"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/Widget.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Widget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8262e15dbc7a4b33dcbfcbd967c81bcd5d7ba4b5ec39769b67f606d9f50d5bcf
products:
  - Tableau Next
---
# Type Alias: Widget

> **Widget**: `object`

Represents a dashboard widget.

## Type declaration

### actions?

> `optional` **actions**: [`Action`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Action.md)[]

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

> `optional` **parameters**: [`WidgetParameters`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/WidgetParameters.md)

A list of parameters for the widget.

### row?

> `optional` **row**: `number`

The row number for the widget.

### rowspan?

> `optional` **rowspan**: `number`

The row span for the widget.

### source?

> `optional` **source**: [`Source`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Source.md)

The data source for the widget.

### type

> **type**: `string`

Required. The type of the widget.
