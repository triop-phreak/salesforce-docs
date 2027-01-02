---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 81bc76d1f9cf3df0f7a2641bba41214e9e1e874b58e639946dd3ac2cd553e24f
title: EXP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/exp.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/exp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17d3813eb4cdd3aede1ce172538b866e85a0968aadb112a93bf2a5fc96f94cbf
products:
  - Data 360
---
# `EXP`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the exponential value of a number (`e` raised to the given power).

## Syntax

```sql
exp(<x>)
```

## Arguments

### Required

- `<x>`: The exponent.

## Returns

Returns the exponential value as a `double precision` value.

## Examples

### Compute an Exponential

Raise `e` to the power of 1.

```sql
SELECT exp(1.0) AS result;
```

Returns `2.71828182845905`.

### Exponential of Zero

Raising `e` to the power of `0` returns `1`.

```sql
SELECT exp(0) AS result;
```

Returns `1`.

## Related Documentation

- [LN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ln.md)
- [POWER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/power.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
