---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fcf9c9bfa4c4c4eb1a8b034f6bbb7f77bebc2d6f41302d26ac482919a7066bc8
title: IN
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/subquery-comparison/subquery-in.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-in.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1146a3a6fd2f2a027aeb387af237f23176e2e9ae2ba72bdeac72362af4ba63d2
products:
  - Data 360
---

# `IN`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Tests whether an expression matches any row returned by a subquery. Returns a boolean result.

## Syntax

```sql
<expression> IN ( <subquery> )
```

## Arguments

### Required

- `<expression>`: The left-hand value to evaluate and compare against each row of the subquery result.
- `<subquery>`: A parenthesized subquery that returns exactly one column.

## Returns

Returns `true` if any subquery row equals the left-hand expression. Returns `false` if no equal row is found, including when the subquery returns no rows.

Returns `NULL` if the left-hand expression is `NULL`, or if there are no equal right-hand values and at least one right-hand row is `NULL`.

## Considerations

- The subquery must return exactly one column.
- `IN` is equivalent to `= ANY`.
- To avoid unexpected results from `NULL` comparisons, filter out `NULL` values in your subquery (for example, `WHERE column IS NOT NULL`).

## Examples

### Match Against Subquery Results

Return rows whose value appears in the subquery result.

```sql
SELECT col1
FROM tab1
WHERE col1 IN (SELECT col2 FROM tab2);
```

## Related Documentation

- [NOT IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/not-in.md)
- [ANY / SOME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/any-some.md)
- [Subquery Comparisons](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-comparison.md)
