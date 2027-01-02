---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2129f1d4723d26b715846c3b2cfa71d1354ef90cc3dbc52dcaff9c0b6323ffd7
title: MOD
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/mod.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/mod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14a6fb0c7b692dbdeb035827482869537e3acf21f81f98ad6fa37ae3a69aa1d5
products:
  - Data 360
---
# `MOD`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the remainder of a division.

## Syntax

```sql
mod(<y>, <x>)
```

## Arguments

### Required

- `<y>`: The dividend.
- `<x>`: The divisor.

## Returns

Returns the remainder of `y`/`x` by using the same data type as the input. Returns `bigint` for `numeric` input.

## Considerations

- The result takes the sign of the dividend (`y`). For example, `mod(-9, 4)` returns `-1`.
- A divisor (`x`) of zero returns an error.

## Examples

### Get a Remainder

Compute the remainder of a division.

```sql
SELECT mod(9, 4) AS result;
```

Returns `1`.

### Remainder of a Negative Dividend

The result takes the sign of the dividend.

```sql
SELECT mod(-9, 4) AS result;
```

Returns `-1`.

## Related Documentation

- [DIV](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/div.md)
- [Mathematical Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-operators.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
