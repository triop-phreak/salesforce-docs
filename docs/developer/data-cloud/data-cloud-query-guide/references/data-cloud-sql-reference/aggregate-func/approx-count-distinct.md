---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b36ce2de3627c22b820159759015c693c70f5df945e31ec9246d9162b6bbd3b5
title: APPROX_COUNT_DISTINCT
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/aggregate-func/approx-count-distinct.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/approx-count-distinct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d83b539d332238a05d2183b9d83e115594458d85791043c27d8a90c13be61cb
products:
  - Data 360
---
# `APPROX_COUNT_DISTINCT`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Computes an approximation of the count of distinct values with a specified expected relative error.

## Syntax

```sql
approx_count_distinct(<expression> [, <error>])
```

## Arguments

### Required

- `<expression>`: An expression of any type to count distinct values for.

### Optional

- `<error>`: A `double precision` value specifying the expected relative error. Must be in the range (0.002, 1]. Defaults to 0.023 (2.3% expected relative error).

## Returns

Returns a `bigint` representing the approximate count of distinct values.

## Considerations

- Faster than exact `count(distinct expression)` for large datasets.
- The error parameter controls the trade-off between accuracy and performance.
- Lower error values provide more accurate results but may require more computation.

## Examples

### Approximate Distinct Count

Get an approximate count of distinct values.

```sql
SELECT approx_count_distinct(customer_id) AS approx_customers
FROM orders;
```

### With Custom Error Rate

Specify a custom error rate for higher accuracy.

```sql
SELECT approx_count_distinct(product_id, 0.01) AS approx_products
FROM sales;
```

Returns an approximate count with 1% expected relative error.

## Related Documentation

- [COUNT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/count.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate.md)
