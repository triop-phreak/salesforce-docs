---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3f2f5c9b3f8ba4be16cb694bd6903a2b5a22feb98fd835e4f45e6d2150c81f58
title: "Handlebars Helper Function: buildRowSetFromString"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/content/mcn-handlebars-reference-content-buildrowsetfromstring.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-content-references/mcn-handlebars-reference-content-buildrowsetfromstring.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfe34fa7955aeddb4bd7dd76c1e48acfb8b36c20b87e7a3080d6346a496078d7
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: buildRowSetFromString

Creates a rowset by splitting a string at a specified delimiter.

## Syntax

```handlebars
{{buildRowSetFromString sourceData delimiter}}
```

## Parameters

| Parameter    | Type   | Description                                                    |
| ------------ | ------ | -------------------------------------------------------------- |
| `sourceData` | String | Required. The string to split into rows.                       |
| `delimiter`  | String | Required. The delimiter that separates values in `sourceData`. |

## Return Value

The function returns a rowset with one unnamed column. Each value separated by `delimiter` is a row in the result.

## Usage Example

This example creates a rowset from a pipe-delimited string and renders each value.

```handlebars
{{#each (buildRowSetFromString "123|456|789" "|")}}
  {{this}}
{{/each}}
```

The example produces this output:

```
123
456
789
```

## Availability

This helper became available in Winter ’27.
