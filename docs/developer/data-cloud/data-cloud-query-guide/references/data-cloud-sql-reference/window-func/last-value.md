---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0bc39faf8656f9b9a65338a9e6d116610713f0a30b08429f6d18e471092f057b
title: LAST_VALUE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/last-value.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/last-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d45634688be916cf850dc9da9e693484a473b8e0f08a1e9c84f212cb6a9a5ff
products:
  - Data 360
---
# `LAST_VALUE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns `<value>` evaluated at the row that's the last row of the window frame.

## Syntax

```sql
last_value(<value>) [ RESPECT NULLS | IGNORE NULLS ] OVER (
  [ PARTITION BY <expression> [, ...] ]
  [ ORDER BY <expression> [, ...] ]
  [ <frame_clause> ]
)
```

## Arguments

### Required

- `<value>`: The expression to evaluate at the last row of the window frame.

### Optional

- `IGNORE NULLS`: Skips `NULL` values within the window frame when determining the last non-`NULL` value. `IGNORE NULLS` is only supported for the `last_value` function.
- `RESPECT NULLS`: Considers `NULL` values within the window frame. This is the default behavior.

## Returns

Returns the same type as `<value>`.

**Null handling:**

- `RESPECT NULLS` is the default and doesn't ignore `NULL` values, so if the last row of the frame has a `NULL` `<value>`, the result is `NULL`.
- With `IGNORE NULLS`, `last_value` returns the most recent non-`NULL` `<value>` within the window frame. If every row in the frame has a `NULL` `<value>`, the result is `NULL`.

## Considerations

- `last_value` considers only the rows within the window frame, not the whole partition. By default, the frame contains the rows from the start of the partition through the last peer of the current row. If `ORDER BY` values tie, the frame includes all peer rows, so `last_value` can return a value from another peer. When `ORDER BY` uniquely orders rows, it returns the current row's value. Add a tie-breaker to `ORDER BY` when you need deterministic results.
- To get the true last value across the entire partition regardless of the current row's position, add an explicit frame such as `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` to the `OVER` clause.
- `IGNORE NULLS` supports only the `last_value` function and isn't available for other window functions.
- For full details on `PARTITION BY`, `ORDER BY`, and frame specifications, see [Window Function Call Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax). To name a window definition for reuse, see the `WINDOW` clause in [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Examples

### Forward-Fill Sparse Values with IGNORE NULLS

A table imported from a spreadsheet can populate a column, such as `country`, on the first row of each group. Use `last_value` with `IGNORE NULLS` to fill in the gaps with the most recent non-`NULL` value.

Sample data:

```sql
 row_no | country | region | amount
 -------+---------+--------+-------
      1 | USA     | North  |   1000
      2 | NULL    | East   |   1200
      3 | NULL    | West   |   3000
      4 | NULL    | South  |   2600
      5 | Germany | North  |   1800
      6 | NULL    | East   |   2700
      7 | NULL    | West   |   1100
      8 | NULL    | South  |   2100
```

```sql
SELECT last_value(country) IGNORE NULLS OVER (ORDER BY row_no) AS country,
   region,
   amount
FROM regions;
```

Result:

```sql
country | region | amount
--------+--------+-------
USA     | North  |   1000
USA     | East   |   1200
USA     | West   |   3000
USA     | South  |   2600
Germany | North  |   1800
Germany | East   |   2700
Germany | West   |   1100
Germany | South  |   2100
```

### Fixed Last Value per Partition

Add an explicit `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` frame to return the same, fixed last value for every row in a partition, instead of the current row's own value.

```sql
SELECT depname, empno, salary,
  last_value(salary) OVER (PARTITION BY depname ORDER BY salary DESC
    ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS lowest_salary
FROM empsalary;
```

Because `salary` is ordered descending, the lowest salary is last in each department's frame, so `lowest_salary` returns that salary for every row in the partition.

## Related Documentation

- [FIRST_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/first-value.md)
- [NTH_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nth-value.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
