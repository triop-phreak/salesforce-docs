---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52b7a94c51b8d595e03bca02b3983a8ef45fbf08623c5b56d694677c32dc3ff8
title: "Handlebars Helper Function: lowercase"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/string/mcn-handlebars-reference-string-lowercase.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-string-references/mcn-handlebars-reference-string-lowercase.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5531ad68a26c842d9fe465af1d8b008037dd3b712865837ee53dd04ced615f46
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: lowercase

Converts all letters in a string to lowercase.

## Syntax

```handlebars
{{lowercase subject culture}}
```

## Parameters

| Parameter | Type   | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| --------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `subject` | String | Required. The string to convert to lowercase.                                                                                                                                                                                                                                                                                                                                                                                                                |
| `culture` | String | A POSIX locale code for culture-specific case conversion, such as `tr-TR`. This parameter is helpful with Turkic languages in which the dotless capital letter `I` is converted to a dotless lowercase letter `ı`, as opposed to the lowercase letter `i` found in other Latin alphabets. The operation supports both hyphen (`az-AZ`) and underscore (`az_AZ`) formats. If you don’t specify a culture code, the operation uses the current system culture. |

## Return Value

The operation returns the input string with all characters converted to lowercase.

If the input is null, the operation returns an empty string. If the input isn’t a string, the operation converts it to a string and converts all characters to lowercase.

## Availability

This helper became available in Winter ’26.
