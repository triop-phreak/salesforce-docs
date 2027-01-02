---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2bc99228f4f0c2840379d98cdd2da96a7f603571424298546eeb4b1d92f0cd1
title: NOT IN
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/subquery-comparison/not-in.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/not-in.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2ed84b290fa6ccd638576d427d790a01bd221da428ab56e8aaabe82cc7092638
products:
  - Data 360
---

# `NOT IN`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Tests whether an expression differs from every row returned by a subquery. Returns a boolean result.

## Syntax

```sql
<expression> NOT IN ( <subquery> )
```

## Arguments

### Required

- `<expression>`: The left-hand value to evaluate and compare against each row of the subquery result.
- `<subquery>`: A parenthesized subquery that returns exactly one column.

## Returns

Returns `true` if only unequal subquery rows are found, including when the subquery returns no rows. Returns `false` if an equal row is found.

Returns `NULL` if the left-hand expression is `NULL`, or if there are no equal right-hand values and at least one right-hand row is `NULL`.

## Considerations

- The subquery must return exactly one column.
- `NOT IN` is equivalent to `<> ALL`.
- To avoid unexpected results, filter out `NULL` values in your subquery (for example, `WHERE column IS NOT NULL`). A single `NULL` can cause the entire expression to return `NULL` instead of `TRUE`.

## Examples

### Exclude Subquery Results

Return rows whose value does not appear in the subquery result.

```sql
SELECT col1
FROM tab1
WHERE col1 NOT IN (SELECT col2 FROM tab2 WHERE col2 IS NOT NULL);
```

## Related Documentation

- [IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-in.md)
- [ALL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/all.md)
- [Subquery Comparisons](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-comparison.md)
