---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c384522db596414ae72e58f681f7cecf8c47f1a58f5b402a26f2ed14d75e977c
title: NULLIF
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/conditional-func/nullif.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nullif.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9a0d9dfc3f29bb2a2396611951c022f2becbad6bb5c24d42fe632cf20f135c18
products:
  - Data 360
---
# `NULLIF`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns `NULL` when two values are equal.

## Syntax

```sql
NULLIF(<value1>, <value2>)
```

## Arguments

### Required

- `<value1>`: The value to evaluate. Returned when the values differ from `<value2>`.
- `<value2>`: The value to compare against `<value1>`.

## Returns

Returns `NULL` if `<value1>` equals `<value2>`. Otherwise, returns `<value1>`.

## Considerations

- `NULLIF` performs the inverse operation of a `COALESCE` default substitution. Use it to convert a placeholder value back to `NULL`.

## Examples

### Convert a Placeholder to Null

Return `NULL` when a value matches a known placeholder.

```sql
SELECT NULLIF('(none)', '(none)') AS result;
```

Returns `NULL` because the two values are equal. If the first value differs from `(none)`, `NULLIF` returns the first value.

## Related Documentation

- [COALESCE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/coalesce.md)
- [CASE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/case.md)
- [Conditional Expressions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/conditional-func.md)
