---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4162af91b6b32ed66f109c68c0b40554dc1d594d56b108e5659320d7b32e91c2
title: Mathematical Operators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/math-operators.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-operators.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9bc565457c59fd79908c3e00ec2b5b84cd24c9f51779f81d07e289b83b48298
products:
  - Data 360
---

# Mathematical Operators

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Operators for performing arithmetic and bitwise calculations on numeric values.

## Operators

| Operator | Description                                      | Example            |
| :------- | :----------------------------------------------- | :----------------- |
| `+`      | addition                                         | `2 + 3` → `5`      |
| `-`      | subtraction                                      | `2 - 3` → `-1`     |
| `*`      | multiplication                                   | `2 * 3` → `6`      |
| `/`      | division (integer division truncates the result) | `4 / 2` → `2`      |
| `%`      | modulo (remainder)                               | `5 % 4` → `1`      |
| `^`      | exponentiation (associates left to right)        | `2.0 ^ 3.0` → `8`  |
| `\|/`    | square root                                      | `\|/ 25.0` → `5`   |
| `\|\|/`  | cube root                                        | `\|\|/ 27.0` → `3` |
| `@`      | absolute value                                   | `@ -5.0` → `5`     |
| `&`      | bitwise AND                                      | `91 & 15` → `11`   |
| `\|`     | bitwise OR                                       | `32 \| 3` → `35`   |
| `#`      | bitwise XOR                                      | `17 # 5` → `20`    |
| `~`      | bitwise NOT                                      | `~1` → `-2`        |
| `<<`     | bitwise shift left                               | `1 << 4` → `16`    |
| `>>`     | bitwise shift right                              | `8 >> 2` → `2`     |

## Considerations

- The bitwise operators (`&`, `|`, `#`, `~`, `<<`, `>>`) work only on integral data types.
- The other operators are available for all numeric data types.

## Related Documentation

- [Numeric Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/numeric.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
