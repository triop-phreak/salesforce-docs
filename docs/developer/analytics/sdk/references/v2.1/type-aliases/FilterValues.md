---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e532038f309126cfbc51b4b668ce2f5987313af0da277b6554a59fccd5c4e53
title: "Type Alias: FilterValues"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/analytics/sdk/references/v2.1/type-aliases/FilterValues.md
canonical_url: https://developer.salesforce.com/docs/analytics/sdk/references/sdk-js-v21/FilterValues.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 594e395597dbe4d601442f5075d6fd29d08fb0cc97fe3dc1eee2d7e479a0d2be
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
