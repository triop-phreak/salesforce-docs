---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac222e90fbf672b992207219c87f0c49a65476a76c0840db668972ccc39e2172
title: "Handlebars Helper Function: multiply"
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/handlebars/reference/math/mcn-handlebars-reference-math-multiply.md
canonical_url: https://developer.salesforce.com/docs/marketing/handlebars-for-marketing-cloud-next/references/mcn-handlebars-math-references/mcn-handlebars-reference-math-multiply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 873062be788a85457ceb93a255395192c4e41c135421a27c22d3526502fbdd5c
products:
  - Marketing Cloud Next
---
# Handlebars Helper Function: multiply

Multiplies two numeric arguments and returns their product. The function can handle both integers and floating-point numbers, and attempts to convert strings to numbers.

## Syntax

```handlebars
{{multiply value1 value2}}
```

## Parameters

| Parameter | Type             | Description                                                                          |
| --------- | ---------------- | ------------------------------------------------------------------------------------ |
| `value1`  | Number or String | Required. The first value to multiply. Must be a number or convertible to a number.  |
| `value2`  | Number or String | Required. The second value to multiply. Must be a number or convertible to a number. |

## Return Value

The function returns the arithmetic product of the two input values. If you provide more than two arguments, the operation multiplies only the first two. The result is always a number rounded to 2 decimal places.

If either input is a string, the operation tries to convert it to a number. If a string value can’t be converted to a number, the operation throws an exception.

## Availability

This helper became available in Winter ’26.
