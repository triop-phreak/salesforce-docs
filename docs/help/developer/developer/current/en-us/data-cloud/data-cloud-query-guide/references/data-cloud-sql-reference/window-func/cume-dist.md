---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b5dc7f9b162ce77b640205cf60dbb2f12794c25bb21a4cc341a911d72da76e4
title: CUME_DIST
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/cume-dist.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/cume-dist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fc5f8c0369100625b967b2e892dccefa8c3cf806ad7c0766987fc5348d3bf8e9
products:
  - Data 360
---
# `CUME_DIST`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the cumulative distribution of the current row within its partition.

## Syntax

```sql
cume_dist() OVER ( [ PARTITION BY <expression> [, ...] ] ORDER BY <expression> [, ...] )
```

## Arguments

`cume_dist` takes no arguments. It depends on the `ORDER BY` clause within `OVER` to determine row order. For full details on the `OVER` clause and window frames, see [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax). For details on naming a window definition with a `WINDOW` clause, see [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Returns

Returns a `double precision` value calculated as (number of partition rows preceding or peer with the current row) / total partition rows. `cume_dist` computes the fraction of partition rows that are less than or equal to the current row and its peers.

## Considerations

- Requires `ORDER BY` in the `OVER` clause. Without `ORDER BY`, all rows are treated as peers and the result isn't meaningful.
- The result range is greater than 0, up to and including 1. The last row (or tied group of last rows) in each partition always gets a `cume_dist` of 1.
- Rows with equal `ORDER BY` values are peers and receive the same `cume_dist`.

## Examples

### Cumulative Distribution by Group

Calculate each employee's cumulative salary distribution within their department.

```sql
SELECT depname, empno, salary, cume_dist() OVER (PARTITION BY depname ORDER BY salary)
FROM empsalary;
```

The highest-salaried employee in each department (or the tied group of highest earners) returns a `cume_dist` of 1 since all rows in the partition are preceding or peer with that row.

### Cumulative Distribution Across All Rows

Omit `PARTITION BY` to calculate the cumulative distribution across the entire result set.

```sql
SELECT empno, salary, cume_dist() OVER (ORDER BY salary)
FROM empsalary;
```

## Related Documentation

- [PERCENT_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/percent-rank.md)
- [RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/rank.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
