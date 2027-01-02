---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db3497d12110272ceb6ffe14b52bc9d13cfdb8b9ae606427b696638ced1eb0ee
title: "Handlebars Helper Function: concat"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/string/mcn-handlebars-reference-string-concat.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-string-references/mcn-handlebars-reference-string-concat.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0fa65285c6ed449b9e3fcc169c53abcdd025c64546bdfc4ec09b9cfaf7ff61cf
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: concat

Combines multiple values into a single string.

## Syntax

```handlebars
{{concat value1 value2 ...}}
```

## Parameters

| Parameter | Type | Description                               |
| --------- | ---- | ----------------------------------------- |
| `value1`  | Any  | Required. The first value to concatenate. |
| `value2`  | Any  | The second value to concatenate.          |
| `...`     | Any  | Additional values to concatenate.         |

## Return Value

The function returns a single string with all input values concatenated together. Each value is converted to a string representation before concatenation. Arrays are converted by concatenating their elements as strings. Null values are skipped during concatenation. The function throws an exception if no arguments are provided.

## Availability

This helper became available in Winter ’26.
