---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cd331beac9c16bea1d1c694eb69286050bcc84a1c1a7f81cf5220a702e673b2f
title: Null and Boolean Predicates
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/comparison-func/null-bool-predicates.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/null-bool-predicates.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 903b2fbbc68ba366d1a8036b1bd952986172505438e5f67f305e515d287d7e74
products:
  - Data 360
---

# Null and Boolean Predicates

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Predicates that test for `NULL` values and boolean truth values. Unlike ordinary comparison operators, these predicates always return `true` or `false`, never `NULL`.

## Syntax

```sql
<a> IS DISTINCT FROM <b>
<a> IS NOT DISTINCT FROM <b>
<expression> IS NULL
<expression> IS NOT NULL
<expression> ISNULL -- nonstandard syntax
<expression> NOTNULL -- nonstandard syntax
<boolean_expression> IS TRUE
<boolean_expression> IS NOT TRUE -- is false or unknown
<boolean_expression> IS FALSE
<boolean_expression> IS NOT FALSE -- is true or unknown
<boolean_expression> IS UNKNOWN
<boolean_expression> IS NOT UNKNOWN -- is true or false
```

## Null-Safe Comparison

Ordinary comparison operators yield `NULL` (signifying "unknown") if either input is `NULL`. For example, `7 = NULL` returns `NULL`. When you need to treat `NULL` as an ordinary value, use the `IS DISTINCT FROM` predicates:

- `a IS DISTINCT FROM b`: For non-`NULL` inputs, this is the same as the `<>` operator. If both inputs are `NULL`, it returns `false`. If one input is `NULL`, it returns `true`.
- `a IS NOT DISTINCT FROM b`: Identical to `=` for non-`NULL` inputs. It returns `true` if both inputs are `NULL`, and `false` if one input is `NULL`.

These predicates handle `NULL` as a normal data value rather than an unknown.

## Null Tests

To check whether a value is or isn't `NULL`, use these predicates:

- `expression IS NULL`
- `expression IS NOT NULL`
- `expression ISNULL` (nonstandard syntax)
- `expression NOTNULL` (nonstandard syntax)

## Boolean Tests

To test the truth value of a boolean expression, use these predicates:

- `IS TRUE` / `IS NOT TRUE` (is false or unknown)
- `IS FALSE` / `IS NOT FALSE` (is true or unknown)
- `IS UNKNOWN` / `IS NOT UNKNOWN` (is true or false)

`IS UNKNOWN` and `IS NOT UNKNOWN` are effectively the same as `IS NULL` and `IS NOT NULL`, respectively, except that the input expression must be of boolean type.

## Examples

### Null-Safe Equality

```sql
SELECT (NULL IS NOT DISTINCT FROM NULL) AS result;
```

Returns `true`, whereas `NULL = NULL` returns `NULL`.

### Filter Out Nulls

```sql
SELECT col1
FROM tab1
WHERE col1 IS NOT NULL;
```

## Related Documentation

- [Comparison Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/comparison-operators.md)
- [Comparison Operators and Predicates](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/comparison-func.md)
