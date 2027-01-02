---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 10d2a03c6f42fb02171bc61c5ae4edc16bcb8be9ffd13463ef4256f7483c0e3d
title: "Type Alias: Widget"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/Widget.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/Widget.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ca01ce5045247842e5ab2c59083282072adcd1b1c5a76e71bcf38c9717b4332e
products:
  - Tableau Next
---
# Type Alias: Widget

> **Widget**: `object`

Represents a dashboard widget.

## Type declaration

### actions?

> `optional` **actions**: [`Action`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/Action.md)[]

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

> `optional` **parameters**: [`WidgetParameters`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/WidgetParameters.md)

A list of parameters for the widget.

### row?

> `optional` **row**: `number`

The row number for the widget.

### rowspan?

> `optional` **rowspan**: `number`

The row span for the widget.

### source?

> `optional` **source**: [`Source`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/Source.md)

The data source for the widget.

### type

> **type**: `string`

Required. The type of the widget.
