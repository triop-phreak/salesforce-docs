---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 744fd643bc51dd5fad8b31e0197e32dcb6cc4b72e0ca4169a04749ebaa2b4a95
title: Window Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/window.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d7c38facc1217e0808202b8f38f31b1e98de56d637bbfea61f349c92ab66e6af
products:
  - Data 360
---
# Window Functions

Window functions calculate a value across related rows while preserving one result row for each input row. Use window functions to rank rows, compare a row with values in its partition, and calculate running or partition-level aggregates.

## Use Window Functions

Add an `OVER` clause after a window function or aggregate function call. The `OVER` clause defines the rows that the function uses for each result row.

```sql
SELECT
    depname,
    empno,
    salary,
    avg(salary) OVER (PARTITION BY depname) AS avg_department_salary
FROM empsalary;
```

This query returns every employee row and calculates the average salary for that employee's department.

## Define a Window

Use these clauses in an `OVER` clause to define a window.

- `PARTITION BY` divides query results into partitions. This function calculates a result separately for each partition. Omit `PARTITION BY` to use all result rows as one partition.
- `ORDER BY` defines the order in which the function processes rows in a partition. This ordering is independent of the top-level `ORDER BY` clause that sorts the final query results.
- A frame clause limits aggregate window functions to a subset of rows in the current partition. Use `ROWS` or `RANGE` with `BETWEEN`, `UNBOUNDED PRECEDING`, `CURRENT ROW`, and `UNBOUNDED FOLLOWING` to define the frame.

For example, this query assigns a rank to each employee within their department, ordered from highest to lowest salary.

```sql
SELECT
    depname,
    empno,
    salary,
    rank() OVER (PARTITION BY depname ORDER BY salary DESC) AS salary_rank
FROM empsalary;
```

When you use `ORDER BY` in a window definition, rows with equal ordering values are peers. Ranking functions return the same rank for peer rows.

## Use Window Frames

Window frames apply to functions that operate on a subset of the current partition, including aggregate functions used with an `OVER` clause. When an `OVER` clause includes `ORDER BY`, the default frame starts at the beginning of the partition and ends at the current row and its peers. Without `ORDER BY`, the default frame includes the entire partition.

This query calculates a running total of salary values.

```sql
SELECT
    empno,
    salary,
    sum(salary) OVER (ORDER BY salary) AS running_salary_total
FROM empsalary;
```

To calculate over the entire partition while retaining `ORDER BY`, specify a frame that starts with the first row and ends with the last row.

```sql
SELECT
    depname,
    empno,
    salary,
    sum(salary) OVER (
        PARTITION BY depname
        ORDER BY salary
        ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING
    ) AS department_salary_total
FROM empsalary;
```

## Name a Window

Use the `WINDOW` clause to name a window definition that multiple functions share.

```sql
SELECT
    depname,
    empno,
    salary,
    sum(salary) OVER department_window AS running_salary_total,
    avg(salary) OVER department_window AS running_salary_average
FROM empsalary
WINDOW department_window AS (
    PARTITION BY depname
    ORDER BY salary DESC
);
```

For the complete `WINDOW` clause syntax, see [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Window Function Call Syntax

A window function call includes an `OVER` clause. Specify a named window or define a window inline.

```sql
<function_name>([ <expression> [, ...] ])
    [ FROM { FIRST | LAST } ]
    [ { RESPECT | IGNORE } NULLS ]
    OVER { <window_name> | ( <window_definition> ) }
<function_name>(*)
    [ { RESPECT | IGNORE } NULLS ]
    OVER { <window_name> | ( <window_definition> ) }
```

An inline `<window_definition>` has this syntax:

```sql
[ <window_name> ]
[ PARTITION BY <expression> [, ...] ]
[ ORDER BY <expression> [ ASC | DESC | USING <operator> ] [ NULLS { FIRST | LAST } ] [, ...] ]
[ <frame_clause> ]
```

Expressions in `PARTITION BY` and `ORDER BY` can't contain window function calls. Without `PARTITION BY`, all rows in the query result belong to one partition. Without `ORDER BY`, rows are processed in an unspecified order.

### Window Frame Syntax

The optional `<frame_clause>` defines which rows in the partition a frame-sensitive function can access. Its syntax is:

```sql
{ RANGE | ROWS } <frame_start> [ <frame_exclusion> ]
{ RANGE | ROWS } BETWEEN <frame_start> AND <frame_end> [ <frame_exclusion> ]
```

`<frame_start>` and `<frame_end>` can be `UNBOUNDED PRECEDING`, `<offset> PRECEDING`, `CURRENT ROW`, `<offset> FOLLOWING`, or `UNBOUNDED FOLLOWING`. If `<frame_end>` is omitted, it defaults to `CURRENT ROW`.

In `ROWS` mode, `CURRENT ROW` refers to the current row. In `RANGE` mode, `CURRENT ROW` refers to the current row's peer group: the frame starts at the first peer and ends at the last peer. A peer is a row with equivalent values in the window's `ORDER BY` expressions.

In `ROWS` mode, an offset is a nonnegative integer number of rows before or after the current row. In `RANGE` mode, the window must have exactly one `ORDER BY` expression; the offset is a nonnegative value compatible with that expression's type and defines the maximum value difference for included rows.

The optional `<frame_exclusion>` can be `EXCLUDE CURRENT ROW`, `EXCLUDE GROUP`, `EXCLUDE TIES`, or `EXCLUDE NO OTHERS`. These options exclude the current row, current row and its peers, peers other than the current row, or no rows, respectively.

The default frame is `RANGE UNBOUNDED PRECEDING`, equivalent to `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. With `ORDER BY`, it includes rows from the start of the partition through the current row's last peer. Without `ORDER BY`, it includes the entire partition. Frame-sensitive functions such as `first_value`, `last_value`, and `nth_value` use this frame; `lag` and `lead` use partition order instead.

## Window Function Reference

### Ranking Functions

- [CUME_DIST](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/cume-dist.md) - Returns the cumulative distribution of the current row and its peers.
- [DENSE_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dense-rank.md) - Returns the rank of the current row without gaps.
- [MODIFIED_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/modified-rank.md) - Returns the rank of the current row with gaps and uses the last peer's rank for ties.
- [NTILE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ntile.md) - Divides a partition into a specified number of roughly equal buckets.
- [PERCENT_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/percent-rank.md) - Returns the relative rank of the current row as a value between 0 and 1.
- [RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/rank.md) - Returns the rank of the current row with gaps.
- [ROW_NUMBER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/row-number.md) - Returns the current row number within its partition, beginning at 1.

### Value Functions

- [FIRST_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/first-value.md) - Returns the value from the first row of the window frame.
- [LAG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lag.md) - Returns a value from a row before the current row.
- [LAST_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/last-value.md) - Returns the value from the last row of the window frame.
- [LEAD](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lead.md) - Returns a value from a row after the current row.
- [NTH_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nth-value.md) - Returns the value from the specified row of the window frame.

### Aggregate Functions as Window Functions

Most aggregate functions become window functions when you add an `OVER` clause. For example, use `sum(amount) OVER (...)` to calculate a running total or a total for each partition. See [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md) for the supported aggregate functions.

## Considerations

- Use window functions only in the `SELECT` list or the top-level `ORDER BY` clause.
- Window functions run after `WHERE`, `GROUP BY`, and `HAVING` filter the query's input rows.
- Window functions run after non-window aggregate functions. You can use an aggregate function in a window function argument, but you can't use a window function in an aggregate function argument.
- Use a subquery to filter rows based on a window-function result.

```sql
SELECT depname, empno, salary
FROM (
    SELECT
        depname,
        empno,
        salary,
        rank() OVER (PARTITION BY depname ORDER BY salary DESC) AS salary_rank
    FROM empsalary
) AS ranked_employees
WHERE salary_rank <= 2;
```

## Related Documentation

- [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
