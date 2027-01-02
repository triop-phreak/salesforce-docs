---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6c2f8eff4ddbc93eb5435b3279ac22e321759ac8ab466525afd2360e1718688e
title: LISTAGG
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/aggregate-func/listagg.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/listagg.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e14c4468acd768a7e6d065769501f4016a8507941dd4398595d908efa315c70c
products:
  - Data 360
---
# `LISTAGG`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ❌ Data 360 Apps

Concatenates the input values from a group into a single string, separated by a delimiter, in the order that you specify.

## Syntax

```sql
listagg([DISTINCT] <value>, <separator>) [WITHIN GROUP (ORDER BY <sort_expression> [ASC | DESC] [NULLS { FIRST | LAST }] [, ...])]
```

## Arguments

### Required

- `<value>`: The string expression to concatenate.
- `<separator>`: A constant string placed between concatenated values. It must be a literal constant, not a computed expression. Pass `NULL::text` (or `''`) to concatenate with no separator.

### Optional

- `DISTINCT`: Concatenates only distinct values. When you use `DISTINCT`, the `ORDER BY` expression (including its collation) must match `<value>`.
- `WITHIN GROUP (ORDER BY <sort_expression> [, ...])`: Orders the values before concatenation. Each sort key accepts `ASC` / `DESC` and `NULLS FIRST` / `NULLS LAST`.

## Returns

A string containing the concatenated values.

**Null handling:**

- `NULL` inputs are always skipped and contribute no separator.
- A group whose values are all `NULL` returns `NULL`.
- Empty-string values are preserved and contribute separators (they aren't treated as `NULL`).

## Considerations

- The separator must be a constant. A computed separator such as `concat('-', '-')` raises an error.
- `LISTAGG` requires string arguments; binary (`bytes`) values aren't supported.
- `LISTAGG` supports the [`FILTER` clause](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/filter-clause.md) to restrict which rows feed the aggregate.
- If no `ORDER BY` is specified, the resulting string contains the entries in an implementation-defined, non-deterministic order.
- `LISTAGG` with `WITHIN GROUP (ORDER BY …)` isn't supported in combination with `ROLLUP`, `CUBE`, or `GROUPING SETS`. Unordered `LISTAGG` (no `WITHIN GROUP`) is supported with all of those.
- `LISTAGG` is equivalent to [`ARRAY_TO_STRING`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/array-func/array-to-string.md) applied to [`ARRAY_AGG`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array-agg.md). Use `ARRAY_AGG` when you need an array rather than a delimited string.

## Examples

### Concatenate values in sort order

Concatenate `x` values in ascending order. The `NULL` input is skipped.

```sql
SELECT listagg(x, ',') WITHIN GROUP (ORDER BY x)
FROM (VALUES ('b'), ('a'), (NULL)) AS t(x);
```

Returns `a,b`.

### One string per group

Build a comma-separated list of tags for each account.

```sql
SELECT account_id,
       listagg(tag, ', ') WITHIN GROUP (ORDER BY tag)
FROM account_tags
GROUP BY account_id;
```

### Restrict rows with FILTER

Compute two independently filtered concatenations in a single query.

```sql
SELECT listagg(id, ',') WITHIN GROUP (ORDER BY updated_at)
         FILTER (WHERE status = 'ok') AS ok_events,
       listagg(id, ',') WITHIN GROUP (ORDER BY updated_at) AS all_events
FROM account_events;
```

## Related Documentation

- [ARRAY_AGG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/array-agg.md)
- [JSON_ARRAYAGG](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/json-arrayagg.md)
- [ARRAY_TO_STRING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/scalar-func/array-func/array-to-string.md)
- [FILTER Clause](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/filter-clause.md)
- [Aggregate Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/aggregate.md)
