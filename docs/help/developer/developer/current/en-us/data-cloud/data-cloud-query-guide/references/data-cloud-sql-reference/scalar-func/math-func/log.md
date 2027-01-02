---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 23de408d7f33d4cf7ee350c7bcfe36b05f1a9ea13f12c996d3dd2fe2730ece8b
title: LOG
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/log.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/log.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c3ff75c5875e54f9cd17c3c6e68c7f8e4065fee33b12ae011b8adc445745beda
products:
  - Data 360
---
# `LOG`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the base 10 logarithm of a number or the logarithm to a specified base.

## Syntax

```sql
log([<base>, ]<value>)
```

## Arguments

### Required

- `<value>`: The value to evaluate.

### Optional

- `<base>`: The logarithm base. When provided, the function returns the logarithm of `<value>` to `<base>`. When omitted, the function returns the base 10 logarithm.

## Returns

Returns the logarithm as a `double precision` value.

## Considerations

- `log` returns an error for zero or negative arguments.
- A base of `1` is undefined and returns an error.

## Examples

### Compute a Base 10 Logarithm

Get the base 10 logarithm of a value.

```sql
SELECT log(100.0) AS result;
```

Returns `2.0`.

### Compute a Logarithm to a Specified Base

Get the logarithm of a value to base 2.

```sql
SELECT log(2.0, 64.0) AS result;
```

Returns `6.0000000000`.

## Related Documentation

- [LN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ln.md)
- [POWER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/power.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
