---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ceeb306456c391790945226c976091db6baa89c96e8dfdc27fd5ffae8702d297
title: ZEROIFNULL
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/conditional-func/zeroifnull.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/zeroifnull.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d3610c99e6046ab1a5ef0c54032c9bfd5fbdcc1f339c6c4b4f8b5c5cb8e44ec3
products:
  - Data 360
---
# `ZEROIFNULL`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API

Returns zero when input is NULL; otherwise, returns input unchanged.

## Syntax

```sql
zeroifnull(<value>)
```

## Arguments

### Required

- `<value>`: Numeric value to check.

## Returns

Returns input when it isn't NULL. For NULL input, returns zero using the input's numeric type.

## Considerations

- Requires exactly one numeric argument.
- `ZEROIFNULL(NULL)` returns `0`.

## Examples

### Replace NULL with zero

Return zero when the input is NULL.

```sql
SELECT zeroifnull(NULL) AS result;
```

Returns `0`.

### Preserve a non-NULL value

Return the input when it isn't NULL.

```sql
SELECT zeroifnull(42) AS result;
```

Returns `42`.

## Related Documentation

- [NULLIFZERO](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nullifzero.md)
- [NVL](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/nvl.md)
- [COALESCE](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/coalesce.md)
