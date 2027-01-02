---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ce9831ee8065abc67f921330ce2e3c5e5617d3240167265b086c94518164ce62
title: "Type Alias: Page"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/Page.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/Page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 224d787bf5164330f9253d167eafc57f9adf8742649f2bea77e9dbaad97b72ca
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

> **widgets**: [`Widget`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/Widget.md)[]

Required. A list of widgets on the page.
