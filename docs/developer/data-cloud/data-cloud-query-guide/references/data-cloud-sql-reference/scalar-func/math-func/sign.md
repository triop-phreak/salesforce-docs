---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d0d618fe67e0a7e8123bd25bd2345588bde3980320242d8277db13e71c7529be
title: SIGN
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/sign.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sign.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03048a76cf09914417d2c1db167d764c212652da22abfeba7a0deeac13b60603
products:
  - Data 360
---
# `SIGN`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the sign of a number: `-1` for negative, `0` for zero, or `+1` for positive.

## Syntax

```sql
sign(<x>)
```

## Arguments

### Required

- `<x>`: The numeric value to evaluate.

## Returns

Returns the sign of the argument by using the same data type as the input.

## Examples

### Get the Sign of a Number

Return the sign of a negative value.

```sql
SELECT sign(-8.4) AS result;
```

Returns `-1`.

## Related Documentation

- [ABS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/abs.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
