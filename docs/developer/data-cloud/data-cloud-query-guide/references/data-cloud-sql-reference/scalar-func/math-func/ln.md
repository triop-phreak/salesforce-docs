---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3de0699fd451b60b14d1abf0ff34bc211d0b52a31ff700118731425a61b7b9d
title: LN
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/ln.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ln.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 720b3db536a43a352da50bb8108d39df47b4cc517027011f300901fb7de2d7bc
products:
  - Data 360
---
# `LN`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the natural logarithm of a number.

## Syntax

```sql
ln(<x>)
```

## Arguments

### Required

- `<x>`: The value to evaluate.

## Returns

Returns the natural logarithm as a `double precision` value.

## Considerations

- `ln` returns an error for zero or negative arguments.

## Examples

### Compute a Natural Logarithm

Get the natural logarithm of a value.

```sql
SELECT ln(2.0) AS result;
```

Returns `0.693147180559945`.

### Natural Logarithm of 1

The natural logarithm of `1` is `0`.

```sql
SELECT ln(1) AS result;
```

Returns `0`.

## Related Documentation

- [LOG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/log.md)
- [EXP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/exp.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
