---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4af37d5b491edfe59de246a4a46c83e412f7ddcfa8cafefd94bf074a64a3cf76
title: "Type Alias: Widget"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/Widget.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Widget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46a82c89fc4e6bf4f5d8946ce637581e9c128ca522cd235101059c0f5181bf8b
products:
  - Tableau Next
---
# Type Alias: Widget

> **Widget**: `object`

Represents a dashboard widget.

## Type declaration

### actions?

> `optional` **actions**: [`Action`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Action.md)[]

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

> `optional` **parameters**: [`WidgetParameters`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/WidgetParameters.md)

A list of parameters for the widget.

### row?

> `optional` **row**: `number`

The row number for the widget.

### rowspan?

> `optional` **rowspan**: `number`

The row span for the widget.

### source?

> `optional` **source**: [`Source`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Source.md)

The data source for the widget.

### type

> **type**: `string`

Required. The type of the widget.
