---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4c373c911861d2af0ff4f09e415e46a3ed402681d56596efd4afca20f2db1292
title: ROW_NUMBER
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/row-number.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/row-number.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f542afb190f8175b50fc640d655338ac863aa3f1abddd283fd879ea5449bbb76
products:
  - Data 360
---
# `ROW_NUMBER`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the number of the current row within its partition, counting from 1.

## Syntax

```sql
row_number() OVER ( [ PARTITION BY <expression> [, ...] ] [ ORDER BY <expression> [, ...] ] )
```

For the full `OVER` clause syntax, including frame clauses and the `WINDOW` clause, see [Window Function Call Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax) and [WINDOW Clause](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Arguments

`row_number` takes no arguments.

## Returns

Returns a `bigint`.

## Considerations

- All window functions depend on the sort ordering specified by `ORDER BY` in the `OVER` clause. If you omit `ORDER BY`, rows are processed in an unspecified order, so the row numbers assigned are also unspecified.
- Unlike `rank` and `dense_rank`, `row_number` doesn't account for peer groups. Every row receives a distinct, sequential number even when rows are tied on the `ORDER BY` expression.

## Examples

### Number Rows Within a Partition

Assign a row number to each employee within their department, ordered by salary from highest to lowest.

```sql
SELECT depname, empno, salary, row_number() OVER (PARTITION BY depname ORDER BY salary DESC)
FROM empsalary;
```

### Number Rows Without a Partition

Omit `PARTITION BY` to number every row in the result set as a single partition.

```sql
SELECT empno, salary, row_number() OVER (ORDER BY salary DESC)
FROM empsalary;
```

## Related Documentation

- [RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/rank.md)
- [DENSE_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/dense-rank.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
