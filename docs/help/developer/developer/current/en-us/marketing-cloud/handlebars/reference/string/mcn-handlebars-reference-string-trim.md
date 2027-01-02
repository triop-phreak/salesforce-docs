---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2e19b24c02cbfff00c388701a111f9d56f87cdef7a4fba2b72e49091ba6f747
title: "Handlebars Helper Function: trim"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/string/mcn-handlebars-reference-string-trim.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-string-references/mcn-handlebars-reference-string-trim.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e94e75c9c53f4361f53b589f0f16683f63b7dc6ef0290d639e4625c21d450a90
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: trim

Removes leading and trailing whitespace from a specified string value. The function can handle strings and attempts to convert other types to strings.

## Syntax

```handlebars
{{trim subject}}
```

## Parameters

| Parameter | Type   | Description                                                                      |
| --------- | ------ | -------------------------------------------------------------------------------- |
| `subject` | String | Required. The string value to trim. Must be a string or convertible to a string. |

## Return Value

The function returns the input with all whitespace characters—including spaces, tabs, and newlines—removed from the beginning and end of the string. If the input is null, the function returns an empty string. If the input isn't a string, the function converts it to a string and trims the whitespace.

## Availability

This helper became available in Winter ’26.
