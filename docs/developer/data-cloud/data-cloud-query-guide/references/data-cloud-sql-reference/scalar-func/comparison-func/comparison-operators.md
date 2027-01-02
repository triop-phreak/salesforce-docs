---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a69e66287eedab77a8e88432ccc8f72c70ca0f32fb9f87c96daf28b0cb9e5a9
title: Comparison Operators
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/comparison-func/comparison-operators.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/comparison-operators.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f124b8fa11c16e329a09a77bf7ba5c3f7b1a882dc6dec74bc57f4feb9698ee30
products:
  - Data 360
---

# Comparison Operators

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Comparison operators compare two values. They are binary operators that return values of type `boolean`.

## Operators

| Operator     | Description              |
| :----------- | :----------------------- |
| `<`          | less than                |
| `>`          | greater than             |
| `<=`         | less than or equal to    |
| `>=`         | greater than or equal to |
| `=`          | equal                    |
| `<>` or `!=` | not equal                |

## Considerations

- Ordinary comparison operators yield `NULL` (signifying "unknown") if either input is `NULL`. For example, `7 = NULL` returns `NULL`. If this behavior doesn't fit your use case, use the [`IS NOT DISTINCT FROM`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/null-bool-predicates.md) predicate to treat `NULL` as an ordinary value.

## Examples

### Compare Two Values

```sql
SELECT 5 > 3 AS result;
```

Returns `true`.

## Related Documentation

- [BETWEEN](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/between.md)
- [Null and Boolean Predicates](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/null-bool-predicates.md)
- [Comparison Operators and Predicates](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/comparison-func.md)
