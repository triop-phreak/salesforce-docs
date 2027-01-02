---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cf0552cd6865d5c79bfc0d321eb8d74a93fc4c966628ab28d7e58690f4405f94
title: POWER
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/power.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/power.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 260cdb2cdbd398f8a58395b773bdfc96ea4ace4a24cea88bc1ea63e514157311
products:
  - Data 360
---
# `POWER`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns a number raised to the power of another number.

## Syntax

```sql
power(<a>, <b>)
```

## Arguments

### Required

- `<a>`: The base.
- `<b>`: The exponent.

## Returns

Returns `a` raised to the power of `b` as a `double precision` or `numeric` value.

## Considerations

- `power(0, 0)` returns `1`.
- Raising zero to a negative power is undefined and returns an error.
- Raising a negative number to a non-integer power yields a complex result and returns an error.

## Examples

### Raise a Number to a Power

Compute a value raised to a power.

```sql
SELECT power(9.0, 3.0) AS result;
```

Returns `729`.

### Zero to the Zero Power

```sql
SELECT power(0, 0) AS result;
```

Returns `1`.

## Related Documentation

- [SQRT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sqrt.md)
- [EXP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/exp.md)
- [Mathematical Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-operators.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
