---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7884e22ded95b27e2dba31f886101e0ffca39fb9c50c0edc3393b1061beced19
title: "Type Alias: Page"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/Page.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Page.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e3e93fb1ee2a2466da784d5938198a2784f5f596710f53a4bc21cbdf1ad6809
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

> **widgets**: [`Widget`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/Widget.md)[]

Required. A list of widgets on the page.
