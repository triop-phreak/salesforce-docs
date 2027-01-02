---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48839927bcac626195b1917145d188352959bf21d4a1dc13d941b29b4dfe1cf6
title: STDDEV/STDDEV_SAMP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/aggregate-func/stddev.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/stddev.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf83bc4e0a443fe726fb67ade4ad9a81c1d44adb720c120f73528fe51b75d559
products:
  - Data 360
---

# `STDDEV/STDDEV_SAMP`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Computes the sample standard deviation of input values.

## Syntax

```sql
stddev(<expression>)
```

## Arguments

### Required

- `<expression>`: An expression of any numerical type.

## Returns

- `NUMERIC(38,6)` for integer-type or numeric arguments.
- `double precision` for floating-point arguments.

Returns NULL if the computation is meaningless.

## Considerations

- Uses N-1 in the denominator (Bessel's correction).
- Use `STDDEV_POP` for population standard deviation.
- Cast the input to `double precision` to get a `double precision` result.

## Examples

### Calculate Standard Deviation

Find the standard deviation of prices.

```sql
SELECT stddev(price) AS price_stddev
FROM products;
```

### Standard Deviation by Group

Calculate standard deviation for each category.

```sql
SELECT category, stddev(price) AS price_stddev
FROM products
GROUP BY category;
```

### Force Double Precision Output

Cast to get a specific output type.

```sql
SELECT stddev(CAST(quantity AS double precision)) AS qty_stddev
FROM orders;
```

## Related Documentation

- [STDDEV_POP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/stddev-pop.md)
- [STDDEV](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/stddev.md)
- [VARIANCE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/variance.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate.md)
