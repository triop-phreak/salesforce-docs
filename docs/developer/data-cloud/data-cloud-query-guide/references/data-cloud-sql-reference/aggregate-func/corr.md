---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bdf4c73d71d29d73f6976fc0283c13495119c4660936476a97d31c0590f70b4
title: CORR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/aggregate-func/corr.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/corr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf316eb611e7b44d04a2732d056fb67882b289a9a4fcadd49d82da272123673d
products:
  - Data 360
---
# `CORR`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Computes the correlation coefficient between two sets of values.

## Syntax

```sql
corr(<Y>, <X>)
```

## Arguments

### Required

- `<Y>`: A `double precision` expression representing the dependent variable.
- `<X>`: A `double precision` expression representing the independent variable.

## Returns

Returns a `double precision` value representing the correlation coefficient, ranging from -1 to 1. Returns NULL if the computation is meaningless (e.g., no valid input pairs).

## Considerations

- Returns NULL if there are no rows where both X and Y are non-null.
- A value of 1 indicates perfect positive correlation.
- A value of -1 indicates perfect negative correlation.
- A value of 0 indicates no linear correlation.

## Examples

### Calculate Correlation

Find the correlation between two variables.

```sql
SELECT corr(sales, advertising_spend) AS correlation
FROM marketing_data;
```

### Correlation by Group

Calculate correlation for each category.

```sql
SELECT category, corr(revenue, visitors) AS revenue_visitor_corr
FROM store_metrics
GROUP BY category;
```

## Related Documentation

- [COVAR_POP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/covar-pop.md)
- [COVAR_SAMP](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/covar-samp.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate.md)
