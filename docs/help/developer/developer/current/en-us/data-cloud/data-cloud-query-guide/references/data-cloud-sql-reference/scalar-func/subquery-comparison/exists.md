---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7570ed85bcb0c84ca4714b477432437a3eed16ab6cff120184df2f5b48dc6e8e
title: EXISTS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/subquery-comparison/exists.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/exists.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1cb258c164342a8a02e3b6b9a97d0cea0ab366945513aacca5639b7e9ba23965
products:
  - Data 360
---
# `EXISTS`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Tests whether a subquery returns any rows. Returns a boolean result.

## Syntax

```sql
EXISTS ( <subquery> )
```

## Arguments

### Required

- `<subquery>`: An arbitrary `SELECT` statement. The subquery is evaluated to determine whether it returns any rows. It can refer to variables from the surrounding query, which act as constants during any one evaluation of the subquery.

## Returns

Returns `true` if the subquery returns at least one row, and `false` if the subquery returns no rows.

## Considerations

- Because the result depends only on whether rows are returned—not on the row contents—the specific columns selected don't affect the result. A common coding convention is to write all `EXISTS` expressions in the form `EXISTS (SELECT 1 WHERE ...)`. Exceptions to this convention include subqueries that use `INTERSECT` or `EXCEPT`.

## Examples

### Correlated Existence Check

Find rows in one table that have a matching row in another. This example is similar to an inner join on `col2`, but it produces at most one output row for each `tab1` row, even if there are several matching `tab2` rows.

```sql
SELECT col1
FROM tab1
WHERE EXISTS (SELECT 1 FROM tab2 WHERE col2 = tab1.col2);
```

## Related Documentation

- [IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-in.md)
- [Subquery Comparisons](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-comparison.md)
