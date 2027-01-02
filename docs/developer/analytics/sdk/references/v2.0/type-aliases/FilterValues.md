---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80a323cea5173735b31704231f04ab7b04c9885046781f11a77069d97d7e4e94
title: "Type Alias: FilterValues"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.0/type-aliases/FilterValues.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v2/FilterValues.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b44898fd77e1840010f41a6ad7f20cd8400bffde9fde8b1c88729f46075952f2
products:
  - Tableau Next
---
# Type Alias: FilterValues

> **FilterValues**: `string`[] \| `number`[] \| `boolean`[] \| `Date`[]

Represents the list of values to use in a filter.
The array must contain values of a single type, mixing data types isn't supported.

Example usages:

- `["Open", "Closed"]`
- `[100, 200, 300]`
- `[true]`
- `["2024-01-01", "2024-06-30"]`
