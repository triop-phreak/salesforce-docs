---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a575cbf9611f7ca47bd782d753df490a65cc32eac904a6daa800ffffc17d89d
title: "Handlebars Helper Function: uppercase"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/string/mcn-handlebars-reference-string-uppercase.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-string-references/mcn-handlebars-reference-string-uppercase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ad400a53f8b8a2f60b1490a32b85a6a5eca5b8822c713b8fb196beb06b9ce3b
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: uppercase

Converts all letters in a string to uppercase.

## Syntax

```handlebars
{{uppercase subject culture}}
```

## Parameters

| Parameter | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `subject` | String | Required. The string to convert to uppercase.                                                                                                                                                                                                                                                                                                                                                                                                                |
| `culture` | String | A POSIX locale code for culture-specific case conversion, such as `tr-TR`. This parameter is helpful with Turkic languages in which the dotless capital letter `I` is converted to a dotless lowercase letter `ı`, as opposed to the lowercase letter `i` found in other Latin alphabets. The operation supports both hyphen (`az-AZ`) and underscore (`az_AZ`) formats. If you don't specify a culture code, the operation uses the current system culture. |

## Return Value

The operation returns the input string with all characters converted to uppercase.

If the input is null, the operation returns an empty string. If the input isn't a string, the operation converts it to a string and converts all characters to uppercase.

## Availability

This helper became available in Winter ’26.
