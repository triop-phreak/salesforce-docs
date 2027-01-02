---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 88baa4c47f425e445b90c360524b9a099f248e85516668d082baf5dc07165ba8
title: "Handlebars Helper Function: if"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/comparison/mcn-handlebars-reference-comparison-if.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-comparison-references/mcn-handlebars-reference-comparison-if.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38311f32d1f54011fa5740dd768e58b1c67204748732a6296c9ac4d7735afc92
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: if

Conditionally renders a block based on whether a value evaluates to `true`. This built-in helper is provided by the Handlebars.Net library.

## Syntax

```handlebars
{{#if condition}}
  <!-- Content when condition evaluates to true -->
{{else if condition2}}
  <!-- Content when condition2 evaluates to true -->
{{else}}
  <!-- Content when condition and condition2 evaluate to false -->
{{/if}}
```

## Parameters

| Parameter   | Type | Description                      |
| ----------- | ---- | -------------------------------- |
| `condition` | Any  | Required. The value to evaluate. |

## Return Value

The function renders the block template if the condition evaluates to `true`. If an `{{else}}` block is provided, it renders that block when the condition evaluates to `false`. The helper also supports `{{else if}}` blocks for multiple conditions.

## Availability

This helper became available in Winter ’26.

## See Also

- _Github_: [Handlebars.Net](https://github.com/Handlebars-Net/Handlebars.Net)
- _Handlebars Language Guide_: [Built-in Helpers](https://handlebarsjs.com/guide/builtin-helpers.html#if)
