---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a573ec20a5f6a41fee16d5b803ca63cbdd389658ff5623baf7d03252ab9c935
title: DENSE_RANK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/dense-rank.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dense-rank.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ffecdb92741dad67475c8ea64858477479923d3a9d0b8fc76db96e73136998fa
products:
  - Data 360
---
# `DENSE_RANK`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the rank of the current row without gaps by counting peer groups within a partition.

## Syntax

```sql
dense_rank() OVER (
  [ PARTITION BY <expression> [, ...] ]
  ORDER BY <expression> [, ...]
)
```

For the full `OVER` clause and frame syntax, see [Window Function Call Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax). For details on naming a window definition with a `WINDOW` clause, see [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Arguments

`dense_rank()` takes no arguments.

## Returns

Returns a `bigint`.

## Considerations

- All window functions depend on the sort ordering specified by `ORDER BY` in the `OVER` clause.
- Rows that aren't unique in the `ORDER BY` columns are peers. Ranking functions give the same answer to all peer rows.
- Unlike `rank()`, which leaves gaps in the rank sequence after ties (for example, 1, 2, 2, 4), `dense_rank()` assigns consecutive integers with no gaps (for example, 1, 2, 2, 3). It counts distinct peer groups rather than row positions.

## Examples

### Rank Salaries Without Gaps

Rank employees within each department by salary, from highest to lowest, without leaving gaps after ties.

```sql
SELECT depname, empno, salary, dense_rank() OVER (PARTITION BY depname ORDER BY salary DESC)
FROM empsalary;
```

For the `develop` department, salaries are `6000, 5200, 5200, 4500, 4200`. `dense_rank()` produces `1, 2, 2, 3, 4` since the tie at `5200` doesn't create a gap before the next rank. `rank()` on the same rows would produce `1, 2, 2, 4, 5`, skipping rank `3` because two rows tied for rank `2`.

## Related Documentation

- [RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/rank.md)
- [MODIFIED_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/modified-rank.md)
- [ROW_NUMBER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/row-number.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
