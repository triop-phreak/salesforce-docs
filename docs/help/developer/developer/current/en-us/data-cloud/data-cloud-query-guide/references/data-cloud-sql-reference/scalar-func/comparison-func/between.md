---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5417824bb3d50f620d187e265c4862af39fd116a5df9cc39379310ec6b7d75c3
title: BETWEEN
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/comparison-func/between.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/between.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2265bfb2f6235a50eaf3e598a8a27d00f0b84f226db3bd861e272025a00657be
products:
  - Data 360
---

# `BETWEEN`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Tests whether a value falls within an inclusive range. Returns a boolean result.

## Syntax

```sql
<a> BETWEEN <x> AND <y>
<a> NOT BETWEEN <x> AND <y>
<a> BETWEEN SYMMETRIC <x> AND <y>
<a> NOT BETWEEN SYMMETRIC <x> AND <y>
```

## Arguments

### Required

- `<a>`: The value to test.
- `<x>`: The lower bound of the range, included in the range.
- `<y>`: The upper bound of the range, included in the range.

## Returns

Returns `true` if `<a>` falls within the range, and `false` otherwise. `NOT BETWEEN` returns the opposite result.

## Considerations

- `a BETWEEN x AND y` is equivalent to `a >= x AND a <= y`. `BETWEEN` treats the endpoint values as included in the range.
- `NOT BETWEEN` does the opposite comparison: `a NOT BETWEEN x AND y` is equivalent to `a < x OR a > y`.
- `BETWEEN SYMMETRIC` first sorts the two bounds, so their order doesn't matter: `a BETWEEN SYMMETRIC x AND y` tests whether `a` falls between the smaller and the larger of `x` and `y`. `NOT BETWEEN SYMMETRIC` is its negation.

## Examples

### Test a Numeric Range

```sql
SELECT 5 BETWEEN 1 AND 10 AS result;
```

Returns `true`.

### Exclude a Range

```sql
SELECT col1
FROM tab1
WHERE col1 NOT BETWEEN 0 AND 100;
```

### Test a Range with Unordered Bounds

```sql
SELECT 5 BETWEEN SYMMETRIC 10 AND 1 AS result;
```

Returns `true` because `BETWEEN SYMMETRIC` sorts the bounds before testing, so `5` is compared against the range `1` to `10`.

## Related Documentation

- [Comparison Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/comparison-operators.md)
- [Comparison Operators and Predicates](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/comparison-func.md)
