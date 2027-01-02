---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2ead6c85d9d33ce09842397cfaef9ce17044f8ac970c9f463ba9f600d59f603b
title: STDDEV_POP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/aggregate-func/stddev-pop.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/stddev-pop.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a9647dfec86d85dc1cd991ed70a8db282cc28d888fdfce5a8e446d724037414c
products:
  - Data 360
---
# `STDDEV_POP`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Computes the population standard deviation of input values.

## Syntax

```sql
stddev_pop(<expression>)
```

## Arguments

### Required

- `<expression>`: An expression of any numerical type.

## Returns

- `NUMERIC(38,6)` for integer-type or numeric arguments.
- `double precision` for floating-point arguments.

Returns NULL if the computation is meaningless.

## Considerations

- Uses N in the denominator (no Bessel's correction).
- Use `STDDEV_SAMP` or `STDDEV` for sample standard deviation.
- Cast the input to `double precision` to get a `double precision` result.

## Examples

### Calculate Population Standard Deviation

Find the population standard deviation of scores.

```sql
SELECT stddev_pop(score) AS score_stddev
FROM test_results;
```

### Population Standard Deviation by Group

Calculate for each group.

```sql
SELECT region, stddev_pop(sales) AS sales_stddev
FROM regional_sales
GROUP BY region;
```

## Related Documentation

- [STDDEV](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/stddev.md)
- [STDDEV](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/stddev.md)
- [VAR_POP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/var-pop.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate.md)
