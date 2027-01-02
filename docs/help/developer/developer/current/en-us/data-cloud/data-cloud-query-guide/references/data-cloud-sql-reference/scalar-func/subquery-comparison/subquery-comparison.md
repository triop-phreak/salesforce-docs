---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97d2ec75e1283dd5f7e33e4909190dec0cd11c4f85061dfb65e0db9ab781d6f0
title: Subquery Comparisons
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/subquery-comparison/subquery-comparison.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-comparison.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 31390e314dba0970adeb6f94c0e0ee8c300a603df82bcf5e14e319aeec8befe8
products:
  - Data 360
---
# Subquery Comparisons

Subquery comparison expressions are SQL-compliant expressions that compare a value or condition against the rows returned by a subquery. All of the expression forms in this section return boolean results.

## Considerations

- Except for `EXISTS`, each subquery must return exactly one column.
- `NULL` values in a subquery can cause a comparison to return `NULL` instead of `TRUE` or `FALSE`. To avoid unexpected results, filter out `NULL` values in your subquery (for example, `WHERE column IS NOT NULL`) when using `ALL` or `NOT IN`.

## Existence Tests

Check whether a subquery returns any rows:

- [EXISTS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/exists.md) — Return true if the subquery returns at least one row.

## Membership Tests

Compare a value against the set of values returned by a subquery:

- [IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/subquery-in.md) — Return true if the value equals any subquery row.
- [NOT IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/not-in.md) — Return true if the value equals none of the subquery rows.

## Quantified Comparisons

Apply a comparison operator across the rows returned by a subquery:

- [ALL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/all.md) — Return true if the comparison holds for every subquery row.
- [ANY / SOME](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/any-some.md) — Return true if the comparison holds for any subquery row.

## Related Documentation

- [Comparison Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/comparison-func/comparison-func.md)
- [Scalar Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-functions.md)
