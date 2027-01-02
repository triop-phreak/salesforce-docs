---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 051ffd2d5984e350de53c6b1b3ef6d7aff1e0d6ec83e7b2c14bc65e34f34b735
title: "Type Alias: Layout"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v1.1/type-aliases/Layout.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/Layout.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ed20d3b0c2e89ef640fcb42da223266e486da37819de11a74d3d419cab19fb37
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

> **pages**: [`Page`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/Page.md)[]

Required. The list of pages in the layout.

### style

> **style**: [`Style`](https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v11/Style.md)

Required. The style of the layout.
