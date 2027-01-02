---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9cb94734403c88af04376a1ece34e2c0747026d7ad1e6d13fd67b85fe9f75d49
title: "Handlebars Helper Function: divide"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/math/mcn-handlebars-reference-math-divide.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-math-references/mcn-handlebars-reference-math-divide.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23963affe408cc7371c51c92667577be9400310d2f123b3c4eab6b4fcd9af887
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: divide

Divides two numeric arguments and returns their quotient. The function can handle both integers and floating-point numbers, and attempts to convert strings to numbers.

## Syntax

```handlebars
{{divide dividend divisor}}
```

## Parameters

| Parameter  | Type             | Description                                                                                     |
| ---------- | ---------------- | ----------------------------------------------------------------------------------------------- |
| `dividend` | Number or String | Required. The number to be divided. Must be a number or convertible to a number.                |
| `divisor`  | Number or String | Required. The number to divide by. Must be a number or convertible to a number, and can’t be 0. |

## Return Value

The function returns the arithmetic quotient of the two input values. If you provide more than two arguments, the operation divides only the first two. The result is always a number rounded to 2 decimal places. If you divide by 0, the operation throws an exception.

If either input is a string, the operation tries to convert it to a number. If a string value can't be converted to a number, the operation throws an exception. Division by zero throws an exception.

## Availability

This helper became available in Winter ’26.
