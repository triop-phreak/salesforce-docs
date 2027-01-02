---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bd380b873e3dc3fe4e7e197d070e52c1b9ef8acb6c43d75a0be316f29b36446
title: LAG
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/lag.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lag.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 606d6cd5d04cb2dc3c5da33b74d2bf811c646705cea1c16cd58dcba682c102bf
products:
  - Data 360
---
# `LAG`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Returns `<value>` evaluated at the row that's `<offset>` rows before the current row within the partition.

## Syntax

```sql
lag(<value> [, <offset> [, <default> ]]) OVER ( [ PARTITION BY <expression> [, ...] ] [ ORDER BY <expression> [, ...] ] )
```

## Arguments

### Required

- `<value>`: The expression to evaluate at the target row.

### Optional

- `<offset>`: The number of rows before the current row. Default: `1`.
- `<default>`: The value to return when the target row doesn't exist, for example when the offset precedes the start of the partition. Must be of the same type as `<value>`. Default: `NULL`.

## Returns

Returns the same type as `<value>`.

**Null handling:**

- If no row exists `<offset>` positions before the current row, `lag` returns `<default>` instead of `<value>`.
- If `<default>` is omitted, `lag` returns `NULL` when the target row doesn't exist.

## Considerations

- **Data 360 Apps:** `LAG` doesn't support a `bigint` offset argument.
- Both `<offset>` and `<default>` are evaluated with respect to the current row, not the target row, so they can reference the current row's own column values.
- `lag` depends on the row order defined by `ORDER BY` in the `OVER` clause and looks backward through that order. It operates over the whole partition rather than the window frame, so frame clauses (`RANGE`, `ROWS`) don't affect its result.
- For more information about the `OVER` clause and window frames, see [Window Function Call Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax). For more information about naming a window definition with a `WINDOW` clause, see [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Examples

### Compare Each Row to the Previous Row

Compare each employee's salary to the salary of the employee before them, ordered by salary within each department.

```sql
SELECT depname, empno, salary, lag(salary) OVER (PARTITION BY depname ORDER BY salary DESC)
FROM empsalary;
```

For each row, `lag` returns the `salary` from the previous row in the `ORDER BY` sequence within the same `depname` partition. The first row of each partition has no preceding row, so `lag` returns `NULL` there.

### Use a Custom Offset and Default

Look back two rows instead of one, and substitute `0` when no such row exists.

```sql
SELECT empno, salary, lag(salary, 2, 0) OVER (ORDER BY salary DESC)
FROM empsalary;
```

The first two rows in the `ORDER BY` sequence have no row two positions before them, so `lag` returns `0` for those rows instead of `NULL`.

## Related Documentation

- [LEAD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lead.md)
- [FIRST_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/first-value.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
