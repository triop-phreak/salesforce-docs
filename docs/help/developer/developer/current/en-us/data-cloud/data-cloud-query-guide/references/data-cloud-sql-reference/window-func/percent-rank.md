---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f020b7e192b4e638fabd7387b84818008c5798f8389c88c2a1c37318b84342d6
title: PERCENT_RANK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/percent-rank.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/percent-rank.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b00d414ba3267a0df58a181b6d4dfb492a7f851d34b0f9686f0ed5c14f682dd8
products:
  - Data 360
---
# `PERCENT_RANK`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the relative rank of the current row within its partition, as a value between 0 and 1.

## Syntax

```sql
percent_rank() OVER ( [ PARTITION BY <expression> [, ...] ] ORDER BY <expression> [, ...] )
```

## Arguments

`percent_rank` takes no arguments. It depends on the `ORDER BY` clause within `OVER` to determine row order. For full details on the `OVER` clause and window frames, see [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax). For details on naming a window definition with a `WINDOW` clause, see [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Returns

Returns a `double precision` value calculated as (`rank` - 1) / (total partition rows - 1). `percent_rank` computes the fraction of partition rows that are less than the current row under the assumption that the current row doesn't exist in the partition.

## Considerations

- Requires `ORDER BY` in the `OVER` clause. Without `ORDER BY`, all rows are treated as peers and the result isn't meaningful.
- The result range is 0 to 1. The row with the lowest `ORDER BY` value in each partition (or one of the tied lowest rows) gets a `percent_rank` of 0.
- Rows with equal `ORDER BY` values are peers and receive the same `percent_rank`.

## Examples

### Percent Rank by Group

Calculate each employee's relative salary rank within their department.

```sql
SELECT depname, empno, salary, percent_rank() OVER (PARTITION BY depname ORDER BY salary)
FROM empsalary;
```

The lowest-salaried employee in each department returns a `percent_rank` of 0, and the highest-salaried employee returns a `percent_rank` of 1 (or a value close to 1 when there are ties).

### Percent Rank Across All Rows

Omit `PARTITION BY` to calculate the relative rank across the entire result set.

```sql
SELECT empno, salary, percent_rank() OVER (ORDER BY salary)
FROM empsalary;
```

## Related Documentation

- [CUME_DIST](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/cume-dist.md)
- [RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/rank.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
