---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4fa4f7fcb64644d73179638f21adcb1898ad67202f6820c7c0f0420ee2d6a398
title: ANY / SOME
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/subquery-comparison/any-some.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/any-some.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5212133ffead226ce410982a3b0be0a1fbf9af64feb2f998f8c3b41b10a73288
products:
  - Data 360
---

# `ANY` / `SOME`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Tests whether a comparison between an expression and any row of a subquery is true. Returns a boolean result. `SOME` is a synonym for `ANY`.

## Syntax

```sql
<expression> <operator> ANY ( <subquery> )
<expression> <operator> SOME ( <subquery> )
```

## Arguments

### Required

- `<expression>`: The left-hand value to evaluate and compare against each row of the subquery result.
- `<operator>`: A comparison operator that returns a boolean result that's applied between the left-hand expression and each subquery row.
- `<subquery>`: A parenthesized subquery that returns exactly one column.

## Returns

Returns `true` if the comparison yields true for any subquery row. Returns `false` if no true result is found, including when the subquery returns no rows.

Returns `NULL` if no comparison returns `true` and at least one right-hand row yields `NULL` for the operator's result.

## Considerations

- The subquery must return exactly one column.
- `IN` is equivalent to `= ANY`.

## Examples

### Compare Against Any Subquery Row

Return rows whose value is greater than at least one value in the subquery result.

```sql
SELECT col1
FROM tab1
WHERE col1 > ANY (SELECT col2 FROM tab2);
```

### Empty Subquery Result

When the subquery returns no rows, `ANY` returns `false`.

```sql
SELECT 1 = ANY (SELECT col2 FROM tab2 WHERE 1 = 0) AS result;
```

Returns `false`.

### NULL in the Subquery Result

When no row matches and at least one row is `NULL`, the result is `NULL` rather than `false`.

```sql
SELECT 1 = ANY (VALUES (2), (3), (NULL)) AS result;
```

Returns `NULL`.

## Related Documentation

- [ALL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/all.md)
- [IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-in.md)
- [Comparison Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/comparison-func/any-some-all-array.md) — the `ANY`/`SOME` array form that doesn't involve a subquery.
- [Subquery Comparisons](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-comparison.md)
