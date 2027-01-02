---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 536e409e2415d6672fc213fb9d5c2deafadab2673a787a4a687b279d7842d932
title: NVL and IFNULL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/conditional-func/nvl.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nvl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7fc26ac00b87f275f81f778d9177755812b889369f4789f99e55bfc6e97ec9af
products:
  - Data 360
---

# `NVL` and `IFNULL`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

`IFNULL` and `NVL` both return a replacement expression when the input expression is NULL.

## Syntax

```sql
nvl(<expr>, <replacement>)
ifnull(<expr>, <replacement>)
```

## Arguments

### Required

- `<expr>`: Expression to check for NULL.
- `<replacement>`: Expression returned when `<expr>` is NULL.

## Returns

Returns `<expr>` when it isn't NULL; otherwise, returns `<replacement>`. Argument types must be compatible.

## Considerations

- Requires exactly two arguments.
- `IFNULL` is an alias of `NVL`.
- Equivalent to `COALESCE` with these two arguments.

## Examples

### Replace NULL

Return the replacement when the first expression is NULL.

```sql
SELECT nvl(NULL, 99) AS result;
```

Returns `99`.

`IFNULL` returns the same result:

```sql
SELECT ifnull(NULL, 99) AS result;
```

Returns `99`.

### Keep a non-NULL value

Return the first expression when it isn't NULL.

```sql
SELECT nvl(42, 0) AS result;
```

Returns `42`.

## Related Documentation

- [COALESCE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/coalesce.md)
- [NULLIFZERO](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nullifzero.md)
- [ZEROIFNULL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/zeroifnull.md)
