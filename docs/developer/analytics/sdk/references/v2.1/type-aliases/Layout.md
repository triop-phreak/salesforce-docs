---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41192144638e2050ed24f94e1dd638d1d08b58e6f18da731d5b3e94ef6c01e1f
title: "Type Alias: Layout"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/Layout.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0247f99533b7fab9b1f16ef053ed5911be93b9e666625f55b68570c0bf9d6566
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

> **pages**: [`Page`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Page.md)[]

Required. The list of pages in the layout.

### style

> **style**: [`Style`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Style.md)

Required. The style of the layout.
