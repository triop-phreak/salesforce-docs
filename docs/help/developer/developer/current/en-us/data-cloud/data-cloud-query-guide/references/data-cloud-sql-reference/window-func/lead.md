---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 390a91bdd0fb584c3fd644f1369370e7407c362817077a339aac580312889a74
title: LEAD
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/lead.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lead.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e46c34112ddff3eb4e5246931fb20ad0f804df1eae7aca90c7abdfb54b4de8f5
products:
  - Data 360
---
# `LEAD`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Returns `<value>` evaluated at the row that's `<offset>` rows after the current row within the partition.

## Syntax

```sql
lead(<value> [, <offset> [, <default> ]]) OVER ( [ PARTITION BY <expression> [, ...] ] [ ORDER BY <expression> [, ...] ] )
```

## Arguments

### Required

- `<value>`: The expression to evaluate at the target row. The result type matches this expression's type.

### Optional

- `<offset>`: The number of rows after the current row. Default: `1`.
- `<default>`: The value to return when the target row doesn't exist, for example when the offset exceeds the end of the partition. Must be the same type as `<value>`. Default: `NULL`.

## Returns

Returns the same type as `<value>`.

**Null handling:**

- If there's no row `<offset>` rows after the current row, `lead` returns `<default>` instead.
- If `<default>` is omitted, it defaults to `NULL`.

## Considerations

- **Data 360 Apps:** `LEAD` doesn't support a `bigint` offset argument.
- Both `<offset>` and `<default>` are evaluated with respect to the current row, not the target row, so they can reference the current row's own column values.
- `lead` depends on the row order defined by `ORDER BY` in the `OVER` clause and looks forward through that order.
- `lead` operates over the whole partition and the `ORDER BY` ordering; it ignores any window frame clause.
- For information about the full `OVER` clause syntax, including `PARTITION BY` and frame clauses, see [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax).
- To name a windowing behavior and reuse it across multiple window function calls, use a `WINDOW` clause. See [SELECT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Examples

### Compare Each Row to the Next Row

Returns each employee's salary alongside the salary of the next employee in descending salary order within the same department.

```sql
SELECT depname, empno, salary, lead(salary) OVER (PARTITION BY depname ORDER BY salary DESC)
FROM empsalary;
```

### Use a Custom Offset and Default

Returns each employee's salary alongside the salary two positions ahead in descending salary order. Returns `0` if the row doesn't exist.

```sql
SELECT empno, salary, lead(salary, 2, 0) OVER (ORDER BY salary DESC)
FROM empsalary;
```

## Related Documentation

- [LAG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/lag.md)
- [LAST_VALUE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/last-value.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
