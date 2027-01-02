---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e80c6c2b664c5b3fca206e7163d184db2ef63c966f4b9b574587aeef8ec62691
title: FLOOR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/floor.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/floor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4dfef76f9ee68990d93df819f287540998f74db24e49b0481ab0670dda1b74b7
products:
  - Data 360
---
# `FLOOR`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the nearest integer less than or equal to the argument.

## Syntax

```sql
floor(<dp_or_numeric>)
```

## Arguments

### Required

- `<dp_or_numeric>`: The double precision or numeric value to round down.

## Returns

Returns the rounded-down value by using the same data type as the input.

## Considerations

- `floor` rounds toward negative infinity, so it differs from `trunc` for negative values. For example, `floor(-1.5)` returns `-2`, but `trunc(-1.5)` returns `-1`.

## Examples

### Round Down

Round a value down to the nearest integer.

```sql
SELECT floor(42.1) AS result;
SELECT floor(-42.8) AS result;
```

Returns `42.0` and `-43.0`.

## Related Documentation

- [CEIL / CEILING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ceil.md)
- [ROUND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/round.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
