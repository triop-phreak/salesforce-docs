---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2b80c16c840bd6b701e9e5a972d1d0cbf55c2068c12b121b477e1a3ada17563f
title: GREATEST and LEAST
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/conditional-func/greatest-least.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/greatest-least.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f0d8feca63d241a66c8efe6ecff87e108dbf6a584f0e85fa5c4dd1bf906df598
products:
  - Data 360
---

# `GREATEST` and `LEAST`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API [Partial](#considerations) Data 360 Apps

Returns the largest or smallest value from a list of expressions.

## Syntax

```sql
GREATEST(<value>, ...)
LEAST(<value>, ...)
GREATEST(PRESERVE NULLS <value>, ...)
LEAST(PRESERVE NULLS <value>, ...)
```

## Arguments

### Required

- `<value>`: An expression to evaluate. Provide two or more arguments. All arguments must be convertible to a common data type, which is the type of the result.

### Optional

- `PRESERVE NULLS`: Includes `NULL` values in the comparison instead of ignoring them.

## Returns

`GREATEST` returns the largest value from the list. `LEAST` returns the smallest value from the list. The result uses the common data type of the arguments.

By default, `GREATEST` and `LEAST` ignore `NULL` values in the list; the result is `NULL` only if all inputs evaluate to `NULL`. When `PRESERVE NULLS` is specified, the result is `NULL` if any input is `NULL`.

## Considerations

- **Data 360 Apps:** `GREATEST` and `LEAST` don't support the `PRESERVE NULLS` option.
- `GREATEST` and `LEAST` compare values across the arguments within a single row. To find the largest or smallest value down a column across rows, use the aggregate functions `MAX` and `MIN`.

## Examples

### Select the Largest Value

Return the largest of several numeric values.

```sql
SELECT GREATEST(3, 7, 2) AS result;
```

Returns `7`.

### Select the Smallest Value

Return the smallest of several numeric values.

```sql
SELECT LEAST(3, 7, 2) AS result;
```

Returns `2`.

### Preserve Null Inputs

Return `NULL` when any input is `NULL`.

```sql
SELECT GREATEST(PRESERVE NULLS 3, NULL, 2) AS result;
```

Returns `NULL` because a `NULL` input is present.

## Related Documentation

- [COALESCE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/coalesce.md)
- [Conditional Expressions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/conditional-func.md)
