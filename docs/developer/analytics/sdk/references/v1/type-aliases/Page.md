---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c7d6d17668a22e135239079d166c1d0d0b90c6f6b155f97f557db9eff09219a9
title: "Type Alias: Page"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1/type-aliases/Page.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 52c98edeae7d4278f6932eaf5b97b5215c8a5e52274bc07564f685d88549c7b2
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

> **widgets**: [`Widget`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v1/Widget.md)[]

Required. A list of widgets on the page.
