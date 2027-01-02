---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e2496f65a7f7be3905cc40facf798e19ad62ce71bdebe23d90824da3f2251716
title: COVAR_SAMP
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/aggregate-func/covar-samp.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/covar-samp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 11d7821cd1981cc8af911c01d3898679f129176cbf4d397c42b8bfd8921b37e1
products:
  - Data 360
---
# `COVAR_SAMP`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Computes the sample covariance between two sets of values.

## Syntax

```sql
covar_samp(<Y>, <X>)
```

## Arguments

### Required

- `<Y>`: A `double precision` expression.
- `<X>`: A `double precision` expression.

## Returns

Returns a `double precision` value representing the sample covariance. Returns NULL if the computation is meaningless.

## Considerations

- **Data 360 Apps:** `COVAR_SAMP` is supported as an aggregate function, but not as a window function.
- Returns NULL if there are fewer than two rows where both X and Y are non-null.
- Sample covariance uses N-1 in the denominator (Bessel's correction).
- Use `COVAR_POP` for population covariance.

## Examples

### Calculate Sample Covariance

Find the sample covariance between two variables.

```sql
SELECT covar_samp(test_score, study_hours) AS covariance
FROM student_data;
```

### Covariance by Group

Calculate covariance for each group.

```sql
SELECT department, covar_samp(performance, experience) AS perf_exp_cov
FROM employees
GROUP BY department;
```

## Related Documentation

- [COVAR_POP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/covar-pop.md)
- [CORR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/corr.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate.md)
