---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b91f779284491d2a9ba3a7f13f490e34c2a276387194ad8b8e0b00196a559192
title: NTH_VALUE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/nth-value.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nth-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5ac872f30aa8ad5b2fcad6020942926533db268e1545ea1c96029c5c9f3e3cf
products:
  - Data 360
---
# `NTH_VALUE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Returns `<value>` evaluated at the row that's the `<nth>` row of the window frame, counting from either the first or the last row in the frame. Returns `NULL` if the row doesn't exist.

## Syntax

```sql
nth_value(<value>, <nth>) [ FROM FIRST | FROM LAST ] OVER (
  [ PARTITION BY <expression> [, ...] ]
  [ ORDER BY <expression> [, ...] ]
  [ <frame_clause> ]
)
```

## Arguments

### Required

- `<value>`: The expression to evaluate at the `<nth>` row of the window frame.
- `<nth>`: An integer specifying which row of the frame to evaluate (1-based).

### Optional

- `FROM FIRST` / `FROM LAST`: Specifies whether `<nth>` is counted from the first row or the last row of the frame. `FROM FIRST` or `FROM LAST` options are valid only for the `nth_value` function. Default: `FROM FIRST`.

## Returns

Returns the same type as `<value>`.

**Null handling:**

- Returns `NULL` if there's no such row, for example if `<nth>` exceeds the number of rows in the frame.

## Considerations

- **Data 360 Apps:** `NTH_VALUE` doesn't support a `bigint` `<nth>` argument.
- **Data 360 Apps:** `NTH_VALUE` doesn't support the `FROM LAST` option.
- Similar to `first_value` and `last_value`, `nth_value` considers only the rows within the window frame, not the whole partition. By default, the frame contains the rows from the start of the partition through the last peer of the current row. Whether a given `<nth>` row exists in the frame, and the result, can change from row to row as `ORDER BY` moves through the partition.
- To get a fixed `<nth>` value across the entire partition regardless of the current row's position, add an explicit frame such as `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` to the `OVER` clause.
- For full details on `PARTITION BY`, `ORDER BY`, and frame specifications, see [Window Function Call Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax). To name a window definition for reuse, see the `WINDOW` clause in [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Examples

### Second-Highest Salary per Department, Counting from First

Uses an explicit `ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING` frame so the frame covers the whole partition, then returns the second-highest salary (`FROM FIRST` is the default) for every row in each department.

```sql
SELECT depname, empno, salary,
  nth_value(salary, 2) OVER (PARTITION BY depname ORDER BY salary DESC
    ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS second_highest
FROM empsalary;
```

### Second-Lowest Salary per Department, Counting from Last

Uses `FROM LAST` to count from the end of the frame instead of the start. Returns the second-lowest salary in each department.

```sql
SELECT depname, empno, salary,
  nth_value(salary, 2) FROM LAST OVER (PARTITION BY depname ORDER BY salary DESC
    ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING) AS second_lowest
FROM empsalary;
```

## Related Documentation

- [FIRST_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/first-value.md)
- [LAST_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/last-value.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
