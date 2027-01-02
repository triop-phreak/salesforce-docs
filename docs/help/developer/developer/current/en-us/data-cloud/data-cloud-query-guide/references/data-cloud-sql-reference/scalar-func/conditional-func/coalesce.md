---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b3f6adf8eb0119e164dca40d5b4746c8335b851d85e934dcec89ec537d52bfa
title: COALESCE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/conditional-func/coalesce.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/coalesce.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 48b019c6426eba78d7d4d9435a071a22722dcfab9a9a8d7bda9a2cbc0682c3a2
products:
  - Data 360
---
# `COALESCE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the first of its arguments that isn't `NULL`.

## Syntax

```sql
COALESCE(<value>, ...)
```

## Arguments

### Required

- `<value>`: An expression to evaluate. Provide two or more arguments. All arguments must be convertible to a common data type.

## Returns

Returns the first argument that isn't `NULL`. Returns `NULL` only if all arguments are `NULL`.

## Considerations

- `COALESCE` evaluates only the arguments needed to determine the result. `COALESCE` doesn't evaluate arguments after the first non-`NULL` argument.
- Use `COALESCE` to substitute a default value for `NULL` values when displaying retrieved data.

## Examples

### Substitute a Default for Null Values

Return the first non-`NULL` value and fall back to a placeholder when the earlier values are `NULL`.

```sql
SELECT COALESCE(NULL, 'backup', '(none)') AS result;
```

Returns `backup`. This query returns the first argument if it isn't `NULL`. Otherwise, it returns the second argument if it isn't `NULL`. Otherwise, it returns `(none)`.

## Related Documentation

- [NULLIF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nullif.md)
- [CASE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/case.md)
- [GREATEST and LEAST](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/greatest-least.md)
- [Conditional Expressions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/conditional-func.md)
