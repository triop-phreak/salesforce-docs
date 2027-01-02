---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 61f4fc178e20dbab11041f89d41c6080f46dda63aed1dc06a74797eb6b41b1b7
title: TRUNC
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/trunc.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/trunc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee5c813a4f16a1c0bf1003f3091f7b983ecea97301c627a9cad0bd2042f56970
products:
  - Data 360
---
# `TRUNC`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Truncates a value toward zero, either to an integer or to a specified number of decimal places.

## Syntax

```sql
trunc(<value> [, <precision>])
```

## Arguments

### Required

- `<value>`: The double precision or numeric value to truncate.

### Optional

- `<precision>`: The number of decimal places to truncate to. When omitted, the value is truncated to an integer.

## Returns

Returns the truncated value by using the same data type as the input.

## Considerations

- `trunc` truncates toward zero, so it differs from `floor` for negative values. For example, `trunc(-1.9)` returns `-1`, but `floor(-1.9)` returns `-2`.
- A negative value for `s` truncates to the left of the decimal point.

## Examples

### Truncate to an Integer

Truncate a value toward zero.

```sql
SELECT trunc(2.5) AS result;
SELECT trunc(-1.9) AS result;
```

Returns `2` and `-1`.

### Truncate to Decimal Places

Truncate a value to two decimal places.

```sql
SELECT trunc(42.4382, 2) AS result;
```

Returns `42.43`.

## Related Documentation

- [ROUND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/round.md)
- [CEIL / CEILING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ceil.md)
- [FLOOR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/floor.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
