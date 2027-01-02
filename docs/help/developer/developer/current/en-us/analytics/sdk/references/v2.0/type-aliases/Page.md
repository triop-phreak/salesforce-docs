---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 569296804fae0779312f3a2d64d9148fda4471c457484463ca22df4f7299cec1
title: "Type Alias: Page"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/Page.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 56e47ecbfae432c5f814d77d69d62003626abc5b5ddffeeefe5a181610dc9422
products:
  - Tableau Next
---
# Type Alias: Page

> **Page**: `object`

Represents a dashboard page.

## Type declaration

### id

> **id**: `string`

Required. The Id of the page.

### label

> **label**: `string`

Required. The label of the page.

### name

> **name**: `string`

Required. The name of the page.

### widgets

> **widgets**: [`Widget`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/Widget.md)[]

Required. A list of widgets on the page.
