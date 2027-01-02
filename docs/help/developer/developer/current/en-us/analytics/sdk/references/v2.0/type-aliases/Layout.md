---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 73d8a6fd558516726062f9171c4cf14a519c9619c50c16b5e65ae59a6f5bec81
title: "Type Alias: Layout"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/Layout.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9fe218ff932cdc0c21c5553b1d1f7d044676ca4cfc474b4cfb4dacfb29129e6b
products:
  - Tableau Next
---
# Type Alias: Layout

> **Layout**: `object`

Represents a component layout.

## Type declaration

### columnCount

> **columnCount**: `number`

Required. The number of columns in the layout.

### id

> **id**: `string`

Required. The Id of the layout.

### name

> **name**: `string`

Required. The name of the layout.

### pages

> **pages**: [`Page`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Page.md)[]

Required. The list of pages in the layout.

### style

> **style**: [`Style`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Style.md)

Required. The style of the layout.
