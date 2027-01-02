---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b70efda79641de57517c2aa1d093dfabc4977f670e5c16d5043f2b500f94c4c
title: FIRST_VALUE (window function)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/first-value.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/first-value.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e741e94b897c3a55fd019e12d958b59fc65ab1adf6b9fe26dfe003b72cd9c21
products:
  - Data 360
---
# `FIRST_VALUE` (window function)

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns `<value>` evaluated at the row that's the first row of the window frame.

## Syntax

```sql
first_value(<value>) OVER (
  [ PARTITION BY <expression> [, ...] ]
  [ ORDER BY <expression> [, ...] ]
  [ <frame_clause> ]
)
```

## Arguments

### Required

- `<value>`: The expression to evaluate at the first row of the window frame.

## Returns

Returns the same type as `<value>`.

## Considerations

- This is the window-function form of `FIRST_VALUE`, used with an `OVER` clause. For the ordered-set aggregate form used with `WITHIN GROUP (ORDER BY ...)`, see [FIRST_VALUE (ordered-set aggregate)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/first-value-ordered-set.md).
- `first_value` considers only the rows within the window frame, not the whole partition. Because the default frame always starts at `UNBOUNDED PRECEDING` (the first row of the partition), `first_value` returns the same, fixed value for every row in the partition under the default frame. Unlike `last_value`, it doesn't need an explicit frame to produce a fixed result.
- If you narrow the frame's start away from the beginning of the partition, for example `ROWS BETWEEN CURRENT ROW AND UNBOUNDED FOLLOWING`, `first_value` evaluates to the current row's own value instead, which changes as `ORDER BY` moves through the partition.
- For full details on `PARTITION BY`, `ORDER BY`, and frame specifications, see [Window Function Call Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax). To name a window definition for reuse, see the `WINDOW` clause in [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Examples

### Default Frame (Fixed Value per Partition)

The default frame always starts at the first row of the partition, so `first_value` returns each department's highest salary for every row in that department.

```sql
SELECT depname, empno, salary,
  first_value(salary) OVER (PARTITION BY depname ORDER BY salary DESC) AS highest_salary
FROM empsalary;
```

### Highest Salary Across the Whole Table

Omitting `PARTITION BY` treats all rows as a single partition, so `first_value` returns the highest salary in the entire table for every row.

```sql
SELECT empno, salary, first_value(salary) OVER (ORDER BY salary DESC) AS highest_salary
FROM empsalary;
```

## Related Documentation

- [LAST_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/last-value.md)
- [NTH_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nth-value.md)
- [FIRST_VALUE (ordered-set aggregate)](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/first-value-ordered-set.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
