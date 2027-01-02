---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13225e7231c3d46f647993a9ecfb1503558365308972af25ad43ada3748b6a69
title: MODIFIED_RANK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/modified-rank.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/modified-rank.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f1952a6eccf1f68c5a21f21f1ad5e043b556757cefe1c159b9bd706e528820f0
products:
  - Data 360
---
# `MODIFIED_RANK`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Returns the rank of the current row within its partition, with gaps, taking the highest row number among tied peers rather than the lowest.

## Syntax

```sql
modified_rank() OVER ( [ PARTITION BY <expression> [, ...] ] ORDER BY <expression> [, ...] )
```

## Arguments

### Required

None.

### Optional

- `PARTITION BY <expression>`: Divides the rows into partitions. `modified_rank` is computed independently within each partition. Without `PARTITION BY`, all rows are treated as a single partition.
- `ORDER BY <expression>`: Determines the order used to compute the rank within each partition. `modified_rank` requires `ORDER BY` to produce a meaningful result.

## Returns

Returns a `bigint`.

## Considerations

- `modified_rank` differs from [RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/rank.md) in how it handles ties: for a group of tied peer rows, `modified_rank` assigns the rank equal to the position of the tied group's last (highest-numbered) peer, while `rank` assigns the position of the group's first (lowest-numbered) peer.
- Like `rank`, `modified_rank` leaves gaps in the sequence after a tie. This differs from [DENSE_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dense-rank.md), which never has gaps.
- For a row with no ties, `rank` and `modified_rank` return the same value.
- For general `OVER` clause syntax, including `PARTITION BY`, `ORDER BY`, and frame clauses, see [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax).
- To reuse a window definition across multiple function calls, define it once in a `WINDOW` clause. See [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Examples

### Compare RANK and MODIFIED_RANK

Contrast how `rank` and `modified_rank` handle tied salaries within each department.

```sql
SELECT
   depname,
   rank() OVER (PARTITION BY depname ORDER BY salary DESC),
   modified_rank() OVER (PARTITION BY depname ORDER BY salary DESC),
   empno,
   salary
FROM empsalary
ORDER BY depname, rank;
```

Result:

```sql
depname   | rank | modified_rank | empno | salary
----------+------+---------------+-------+-------
develop   |    1 |             1 |     8 |   6000
develop   |    2 |             3 |    10 |   5200
develop   |    2 |             3 |    11 |   5200
develop   |    4 |             4 |     9 |   4500
develop   |    5 |             5 |     7 |   4200
personnel |    1 |             1 |     2 |   3900
personnel |    2 |             2 |     5 |   3500
sales     |    1 |             1 |     1 |   5000
sales     |    2 |             3 |     4 |   4800
sales     |    2 |             3 |     3 |   4800
(10 rows)
```

In the `develop` department, empno `10` and `11` are tied at salary `5200`. `rank` assigns them both `2` (the position of the first peer), while `modified_rank` assigns them both `3` (the position of the last peer).

## Related Documentation

- [RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/rank.md)
- [DENSE_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dense-rank.md)
- [ROW_NUMBER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/row-number.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
