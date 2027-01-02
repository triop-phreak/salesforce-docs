---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: af326308f5aa6e12b1f1a8d1ba98d09ffe962ed30851f11e6ade6e1e087f9142
title: ALL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/subquery-comparison/all.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/all.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01ac3abdd5f0e850096790d4a7a7141bdd20f516a0cb1f6068cc753e548700dd
products:
  - Data 360
---

# `ALL`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Tests whether a comparison between an expression and every row of a subquery is true. Returns a boolean result.

## Syntax

```sql
<expression> <operator> ALL ( <subquery> )
```

## Arguments

### Required

- `<expression>`: The left-hand value to evaluate and compare against each row of the subquery result.
- `<operator>`: A comparison operator that returns a boolean result that's applied between the left-hand expression and each subquery row.
- `<subquery>`: A parenthesized subquery that returns exactly one column.

## Returns

Returns `true` if every subquery row yields true, including when the subquery returns no rows. Returns `false` if any comparison yields false.

Returns `NULL` if no comparison with a subquery row returns false and at least one comparison returns `NULL`.

## Considerations

- The subquery must return exactly one column.
- `NOT IN` is equivalent to `<> ALL`.
- **Tip:** To avoid unexpected results, filter out `NULL` values in your subquery (for example, `WHERE column IS NOT NULL`) when using `ALL` or `NOT IN`. A single `NULL` can cause the entire expression to return `NULL` instead of `TRUE`.

## Examples

### Compare Against Every Subquery Row

Return rows whose value is greater than every value in the subquery result.

```sql
SELECT col1
FROM tab1
WHERE col1 > ALL (SELECT col2 FROM tab2 WHERE col2 IS NOT NULL);
```

### Empty Subquery Result

When the subquery returns no rows, `ALL` returns `true` because every row (of which there are none) trivially satisfies the comparison.

```sql
SELECT 1 = ALL (SELECT col2 FROM tab2 WHERE 1 = 0) AS result;
```

Returns `true`.

## Related Documentation

- [ANY / SOME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/any-some.md)
- [NOT IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/not-in.md)
- [Comparison Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/comparison-func/any-some-all-array.md) — the `ALL` array form that doesn't involve a subquery.
- [Subquery Comparisons](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-comparison.md)
