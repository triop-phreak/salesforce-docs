---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 024068e4fa3b941d4b978f5c5b131c78b5464729759cfbb747042a6daaf7a05b
title: "Type Alias: Layout"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/Layout.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 763385a211670171e12956747278e084598949c868d5f55b46ddb96008e6381e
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

> **pages**: [`Page`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Page.md)[]

Required. The list of pages in the layout.

### style

> **style**: [`Style`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Style.md)

Required. The style of the layout.
