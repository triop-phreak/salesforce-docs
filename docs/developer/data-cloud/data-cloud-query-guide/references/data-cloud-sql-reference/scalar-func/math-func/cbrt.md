---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2e65e14f68d6cbe6b9ae70c31cb647a5a8e07727db7cee26e1a2e86e8029beb
title: CBRT
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/cbrt.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/cbrt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a613434c56ba265b0a8bc29c12ddebf906adf9990aaf785e0553c431802f7aa4
products:
  - Data 360
---
# `CBRT`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the cube root of a number.

## Syntax

```sql
cbrt(<dp>)
```

## Arguments

### Required

- `<dp>`: The double precision value to evaluate.

## Returns

Returns the cube root as a `double precision` value.

## Considerations

- Unlike `sqrt`, `cbrt` accepts negative arguments. The cube root of a negative number is negative.

## Examples

### Get a Cube Root

Compute the cube root of a value.

```sql
SELECT cbrt(27.0) AS result;
```

Returns `3.0`.

### Cube Root of a Negative Number

```sql
SELECT cbrt(-1000) AS result;
```

Returns `-10`.

## Related Documentation

- [SQRT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sqrt.md)
- [Numeric Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/numeric.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
