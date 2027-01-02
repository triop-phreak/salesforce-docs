---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67103b64ac1f453fe2cadb86cb4b848ea9990b5f447c0d5188e8a84d9647e72f
title: Conditional Expressions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/conditional-func/conditional-func.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/conditional-func.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb9b3fc0caffc48a6f25f5a1cb541b2504192afa8fbf3c64cefff71cd8ba95af
products:
  - Data 360
---
# Conditional Expressions

Conditional expressions select one of multiple result values. Use conditional expressions to:

- **Branch on conditions** to return different results for different cases.
- **Substitute defaults** for `NULL` values or convert specific values to `NULL`.
- **Select the largest or smallest** value from a list of expressions.

## Considerations

- `CASE` and `COALESCE` evaluate only the subexpressions needed to determine the result. `GREATEST` and `LEAST` evaluate every argument.
- The data types of all result values must be convertible to a single output type.

## Conditional Logic

Return different results based on conditions:

- [CASE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/case.md) — Return a result based on the first matching condition or value.
- [IFF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/iff.md) — Select an expression based on a Boolean condition; a NULL condition selects the false expression.

## Null Handling

Substitute defaults for `NULL` values or convert values to `NULL`:

- [COALESCE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/coalesce.md) — Return the first non-`NULL` argument.
- [NVL and IFNULL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nvl.md) — Return a replacement when the first expression is NULL; `IFNULL` is an alias of `NVL`.
- [NULLIF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nullif.md) — Return `NULL` when two values are equal.
- [NULLIFZERO](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nullifzero.md) — Return NULL when numeric input is zero.
- [ZEROIFNULL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/zeroifnull.md) — Return zero when numeric input is NULL.

## Value Selection

Choose the largest or smallest value from a list:

- [GREATEST and LEAST](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/greatest-least.md) — Select the largest or smallest value from a list of expressions.

## Related Documentation

- [Scalar Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-functions.md)
