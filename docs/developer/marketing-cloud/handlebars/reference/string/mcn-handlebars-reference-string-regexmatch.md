---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4077130d2360ec564cf48cc864c570c81838e057db41432fd88077091217dedd
title: "Handlebars Helper Function: regExMatch"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/string/mcn-handlebars-reference-string-regexmatch.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-string-references/mcn-handlebars-reference-string-regexmatch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 244a2e10e31e05ded314f355fad19110ec52a0c54394d31be8b6c60580f90109
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: regExMatch

Searches a string for a pattern by using a regular expression and returns the result.

## Syntax

```handlebars
{{regExMatch sourceString regExPattern
  returnValue [explicitCapture=true|false]
  [ignoreCase=true|false] [ignorePatternWhitespace=true|false]
  [multiline=true|false]}}
```

## Parameters

| Parameter                 | Type    | Description                                                                                                                                                                              |
| ------------------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sourceString`            | String  | Required. The string to search.                                                                                                                                                          |
| `regExPattern`            | String  | Required. The regular expression to apply to `sourceString`.                                                                                                                             |
| `returnValue`             | String  | Required. The name or ordinal of the matching group to return. Use `"0"` to return the full match.                                                                                       |
| `explicitCapture`         | Boolean | Indicates whether the expression captures only explicitly named groups. Specify as a named parameter.                                                                                    |
| `ignoreCase`              | Boolean | Indicates whether the regular expression uses case-insensitive matching. Specify as a named parameter.                                                                                   |
| `ignorePatternWhitespace` | Boolean | Indicates whether to exclude unescaped white space from the pattern. Specify as a named parameter.                                                                                       |
| `multiline`               | Boolean | Indicates whether to use multiline mode, where `^` and `$` indicate the beginning and end of each line instead of the beginning and end of `sourceString`. Specify as a named parameter. |

The helper supports the same regular expression patterns and options as the `java.util.regex` package. See _Java Platform API Specification_: [Class Pattern](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/regex/Pattern.html).

## Return Value

The function returns text from the source string that matches the specified pattern. If the pattern doesn’t match any content from the source string, the function returns an empty string.

## Usage Example

This example validates a subscriber-supplied coupon code by checking whether it contains five to seven alphanumeric characters, and returns the matched code.

```handlebars
{{set couponCode="save23"}}

{{regExMatch couponCode "^[A-Z0-9]{5,7}$" "0" ignoreCase=true}}
```

The pattern matches the entire string.

Because the value of the `ignoreCase` option is `true`, the pattern matches the entire `couponCode` string, even though the string uses only lowercase letters and the pattern specifies only uppercase letters. The helper returns:

```
save23
```

## Availability

This helper became available in Winter ’27.
