---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 954c762396264ba72667e1937dc924e1bddaf967203eb63b5bbaaabea10203aa
title: "Handlebars Helper Function: each"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/objects/mcn-handlebars-reference-objects-each.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-objects-references/mcn-handlebars-reference-objects-each.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5795747cc87ad0c6848d65a41c3052ed8af60e89dc0d4254c658cdc2487a2c2
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: each

Iterates over arrays, lists, and objects, rendering a block for each element.

## Syntax

```handlebars
{{#each collection}}
  {{this}}
{{/each}}
```

## Parameters

| Parameter    | Type            | Description                                           |
| ------------ | --------------- | ----------------------------------------------------- |
| `collection` | Array or Object | Required. The array, list, or object to iterate over. |

## Return Value

The function renders the block template for each element in the collection. Within the block, `{{this}}` refers to the current element. The helper provides standard Handlebars loop variables such as `@index`, `@key`, `@first`, and `@last`.

## Availability

This helper became available in Winter ’26.
