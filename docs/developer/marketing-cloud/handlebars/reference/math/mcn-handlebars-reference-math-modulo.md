---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0d7b7a0ae300f3f20028d12b16c5bb2969d74c6df0a6cd904761cc14e3a9a698
title: "Handlebars Helper Function: modulo"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/math/mcn-handlebars-reference-math-modulo.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-math-references/mcn-handlebars-reference-math-modulo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0f8dbe61aff2523014075234c6a27ab80057eb882e44e77ddb1b668562775dfa
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: modulo

Performs the modulo operation on two numeric arguments and returns the remainder. The function can handle both integer and floating-point numbers, and attempts to convert strings to numbers.

## Syntax

```handlebars
{{modulo value1 value2}}
```

## Parameters

| Parameter | Type             | Description                                                                                        |
| --------- | ---------------- | -------------------------------------------------------------------------------------------------- |
| `value1`  | Number or String | Required. The first value (dividend). Must be a number or convertible to a number.                 |
| `value2`  | Number or String | Required. The second value (divisor). Must be a number or convertible to a number, and can’t be 0. |

## Return Value

The function returns the remainder of the division operation. If you provide more than two arguments, the operation uses only the first two. The result is always a number rounded to 2 decimal places. If you divide by 0, the operation throws an exception.

If either input is a string, the operation tries to convert it to a number. If a string value can’t be converted to a number, the operation throws an exception. Division by zero throws an exception.

## Availability

This helper became available in Winter ’26.
