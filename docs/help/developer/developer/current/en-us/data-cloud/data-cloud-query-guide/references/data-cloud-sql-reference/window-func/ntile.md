---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4426d2e328137cd7aa53a6a7ea4957ae809a37d6b87389f0e02d628e3d328f1b
title: NTILE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/window-func/ntile.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ntile.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9400335bb3977dc193b85ae7f86feaa4b5aca789eb8cf23f494cbe58731484d1
products:
  - Data 360
---
# `NTILE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns an integer ranging from 1 to `<num_buckets>` and divides the partition as equally as possible.

## Syntax

```sql
ntile(<num_buckets>) OVER ( [ PARTITION BY <expression> [, ...] ] ORDER BY <expression> [, ...] )
```

For the full `OVER` clause syntax, including frame clauses and the `WINDOW` clause, see [Window Function Call Syntax](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md#window-function-call-syntax) and [WINDOW Clause](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/sql-commands/select-window.md).

## Arguments

### Required

- `<num_buckets>`: An integer specifying how many buckets to divide the partition's rows into.

## Returns

Returns an `integer`.

## Considerations

- `ntile` depends on the `ORDER BY` clause of the window definition to determine the order of rows before dividing them into buckets.
- Rows are divided into `<num_buckets>` buckets, numbered 1 through `<num_buckets>`, as equally as possible. If the number of rows in the partition doesn't divide evenly by `<num_buckets>`, some buckets contain one more row than others.

## Examples

### Divide Rows Into Quartiles

Divide employees into four buckets by salary, from highest to lowest.

```sql
SELECT depname, empno, salary, ntile(4) OVER (ORDER BY salary DESC)
FROM empsalary;
```

### Divide Rows Into Buckets Within a Partition

Divide each department's employees into two buckets by salary.

```sql
SELECT depname, empno, salary, ntile(2) OVER (PARTITION BY depname ORDER BY salary DESC)
FROM empsalary;
```

## Related Documentation

- [ROW_NUMBER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/row-number.md)
- [PERCENT_RANK](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/percent-rank.md)
- [CUME_DIST](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/cume-dist.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/aggregate-func/aggregate.md)
- [Window Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/window.md)
