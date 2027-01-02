---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e41912109948726e8ce724ed356ef6170441e50f2de136f28bf176b3673027a4
title: NULLIFZERO
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/conditional-func/nullifzero.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nullifzero.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5d0ba0cd15ab48700badba4413c82d7de137120607abb805c4ff0eb9d6446829
products:
  - Data 360
---
# `NULLIFZERO`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

Returns NULL when numeric input is zero; otherwise, returns input unchanged.

## Syntax

```sql
nullifzero(<value>)
```

## Arguments

### Required

- `<value>`: Numeric expression to check.

## Returns

Returns NULL for zero input; otherwise, returns input with its numeric type.

## Considerations

- Requires exactly one numeric argument.
- NULL input returns NULL.
- Positive and negative zero, including `-0.0`, return NULL.
- Untyped NULL input returns NULL.

## Examples

### Convert zero to NULL

Return NULL for a zero input.

```sql
SELECT nullifzero(0) AS result;
```

Returns `NULL`.

### Preserve a nonzero value

Return the input when it isn't zero.

```sql
SELECT nullifzero(42) AS result;
```

Returns `42`.

## Related Documentation

- [ZEROIFNULL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/zeroifnull.md)
- [NULLIF](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nullif.md)
- [NVL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nvl.md)
