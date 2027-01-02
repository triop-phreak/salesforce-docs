---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 539b4ee17255063c0bc78498ec37e41ce9f66d65c92cad9ed646e67dffcda1de
title: DIV
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/div.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/div.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 54e786ae2624a8dbc73d8564b80cd01b9ded1d74f363d855a1b55e26b0758ac4
products:
  - Data 360
---
# `DIV`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Returns the integer quotient of two numbers.

## Syntax

```sql
div(<y>, <x>)
```

## Arguments

### Required

- `<y>`: The dividend.
- `<x>`: The divisor.

## Returns

Returns the integer quotient of `y`/`x` by using the same data type as the input. Returns `bigint` for `numeric` input.

## Considerations

- **Data 360 Apps:** `DIV` supports integer arguments. Non-integer arguments aren't supported.
- The quotient is truncated toward zero.
- A divisor (`x`) of zero returns an error.

## Examples

### Get an Integer Quotient

Divide two integers and discard the remainder.

```sql
SELECT div(9, 4) AS result;
```

Returns `2`.

### Ignore Division-by-Zero Errors

Normally, division by zero results in a query error. To return `NULL` instead, use [NULLIF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/conditional-func/nullif.md).

```sql
SELECT a / NULLIF(b, 0) AS result;
```

Returns `NULL` when `b` is zero.

## Related Documentation

- [MOD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/mod.md)
- [Mathematical Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-operators.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
