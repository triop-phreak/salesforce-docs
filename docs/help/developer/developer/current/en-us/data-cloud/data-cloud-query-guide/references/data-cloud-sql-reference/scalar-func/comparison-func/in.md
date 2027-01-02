---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f87502acfd3bd15f836d36442bc22b1b6e922cbbefa433fc6036cdfa36ac557c
title: IN and NOT IN
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/comparison-func/in.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/in.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dfffebffb78e9cbc4327db3f8b13e41b2d8cd85b793ef78607dd073eca65d00
products:
  - Data 360
---

# `IN` and `NOT IN`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Compares an expression against a list of values. Returns a boolean result.

## Syntax

```sql
<expression> IN ( <value>, ... )
<expression> NOT IN ( <value>, ... )
```

## Arguments

### Required

- `<expression>`: The left-hand value to compare.
- `<value>, ...`: A parenthesized list of scalar expressions. The left-hand value is compared against each expression in the list.

## Returns

`IN` returns `true` if the left-hand value equals any value in the list, and `false` otherwise. `NOT IN` returns `true` if the left-hand value is unequal to every value in the list—a shorthand for `expression <> value1 AND expression <> value2 AND ...`.

Returns `NULL` if the left-hand expression is `NULL`, or if there are no equal right-hand values and at least one right-hand value is `NULL`.

## Considerations

- The right-hand side is a parenthesized list of scalar expressions, not a subquery. For the subquery forms, see [IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/subquery-comparison/subquery-in.md) and [NOT IN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/subquery-comparison/not-in.md).
- To avoid unexpected `NULL` results with `NOT IN`, ensure the value list contains no `NULL` values.

## Examples

### Match Against a List

```sql
SELECT col1
FROM tab1
WHERE col1 IN ('a', 'b', 'c');
```

### Exclude a List

```sql
SELECT col1
FROM tab1
WHERE col1 NOT IN (1, 2, 3);
```

## Related Documentation

- [ANY, SOME, and ALL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/any-some-all-array.md)
- [Subquery Comparisons](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/subquery-comparison/subquery-comparison.md)
- [Comparison Operators and Predicates](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/comparison-func.md)
