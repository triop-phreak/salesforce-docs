---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9758948680239d5ac8c0a4861ad53449ed9f4d1704057b9e9aee3ec373b5c121
title: RANK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/rank.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/rank.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4522f17d92c81a05e6f4dbfbea3b7152798f64681741ad5c281f139128994126
products:
  - Data 360
---
# `RANK`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the rank of the current row with gaps; same as `row_number` of its first peer.

## Syntax

```sql
rank() OVER ( [ PARTITION BY <expression> [, ...] ] ORDER BY <expression> [, ...] )
```

## Arguments

`rank` takes no arguments.

## Returns

Returns a `bigint`.

## Considerations

- `rank` depends on the `ORDER BY` clause of the window definition to determine the rank of each row. Without `ORDER BY`, all rows are peers and every row gets a rank of 1.
- Rows that aren't unique in the `ORDER BY` columns are peers and receive the same rank.
- After a group of tied rows, the next rank skips ahead by the number of tied rows and leaves a gap. For example, two rows tied at rank 2 are followed by rank 4, not rank 3.
- `rank` contrasts with `dense_rank`, which ranks without gaps, and with `modified_rank`, which also produces gaps but assigns the tied group the rank of its last peer instead of its first. For more information, see [DENSE_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dense-rank.md) and [MODIFIED_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/modified-rank.md).
- For more information about the `OVER` clause and window frames, see [Window Function Call Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax). For more information about naming a window definition with a `WINDOW` clause, see [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Examples

### Rank Rows Within a Partition

Rank employees by salary within each department.

```sql
SELECT
    depname,
    rank() OVER (PARTITION BY depname ORDER BY salary DESC) AS rank,
    salary,
    empno
FROM empsalary
ORDER BY depname, rank;
```

Result:

```sql
depname   | rank | salary | empno
----------+------+--------+------
develop   |    1 |   6000 |     8
develop   |    2 |   5200 |    10
develop   |    2 |   5200 |    11
develop   |    4 |   4500 |     9
develop   |    5 |   4200 |     7
personnel |    1 |   3900 |     2
personnel |    2 |   3500 |     5
sales     |    1 |   5000 |     1
sales     |    2 |   4800 |     4
sales     |    2 |   4800 |     3
(10 rows)
```

The `rank` function produces a numerical rank for each unique `ORDER BY` value in the current row's partition and uses the order defined by the `ORDER BY` clause. In the `develop` department, `empno` 10 and 11 tie for rank 2, so the next row, `empno` 9, receives rank 4 rather than rank 3.

### Rank Rows Without Partitioning

Rank all rows in a table by salary without dividing them into partitions.

```sql
SELECT empno, salary, rank() OVER (ORDER BY salary DESC)
FROM empsalary;
```

Omitting `PARTITION BY` treats all rows as a single partition, so the rank reflects each employee's salary standing across the entire table.

## Related Documentation

- [ROW_NUMBER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/row-number.md)
- [DENSE_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dense-rank.md)
- [MODIFIED_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/modified-rank.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
