---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36e42cbcddac7011a71883279676bc1a7922f0e3ef444b8c6337b8ac2ef37fc6
title: IFF
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/conditional-func/iff.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/iff.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f9693aa5e4c71ade6636f452ea5f1854e1537cda10ef62487f782dfebaddf561
products:
  - Data 360
---
# `IFF`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

Returns the first expression when condition is true and the second expression if it is false.

## Syntax

```sql
iff(<condition>, <true_expr>, <false_expr>)
```

## Arguments

### Required

- `<condition>`: Boolean condition to evaluate.
- `<true_expr>`: Expression returned when condition is true.
- `<false_expr>`: Expression returned when condition is false or NULL.

## Returns

Returns the selected expression. Result expressions must be convertible to a common type.

## Considerations

- Requires a Boolean condition and exactly three arguments.
- A NULL condition returns `<false_expr>`.
- Compatible numeric result expressions can widen to a common type.

## Examples

### Return the true expression

Select the first result when condition evaluates to true.

```sql
SELECT iff(TRUE, 'yes', 'no') AS result;
```

Returns `yes`.

### Return the false expression for a NULL condition

Select the false result when condition is NULL.

```sql
SELECT iff(NULL, 'yes', 'no') AS result;
```

Returns `no`.

## Related Documentation

- [Conditional Expressions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/conditional-func.md)
- [CASE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/case.md)
- [NVL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nvl.md)
