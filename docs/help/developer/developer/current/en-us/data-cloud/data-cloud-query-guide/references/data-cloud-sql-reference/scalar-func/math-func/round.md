---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d5aa07685b859ba120cd9d825be7618b86bb33e17f9f99871d7d62c896c82fe5
title: ROUND
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/round.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/round.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5767ff4ccd78b01da6f4d0f2ef7c8eafa769a26329aa7ef5c25fc39340c6362d
products:
  - Data 360
---
# `ROUND`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Rounds a value to the nearest integer or to a specified number of decimal places.

## Syntax

```sql
round(<value> [, <precision>])
```

## Arguments

### Required

- `<value>`: The double precision or numeric value to round.

### Optional

- `<precision>`: The number of decimal places to round to. When omitted, the value is rounded to the nearest integer.

## Returns

Returns the rounded value by using the same data type as the input.

## Considerations

- Rounding behavior on ties (values exactly halfway between two integers) is unspecified.
- A negative value for `s` rounds to the left of the decimal point.
- Non-finite floating-point values (`Infinity`, `NaN`) are returned unchanged.

## Examples

### Round to the Nearest Integer

Round a value with no decimal places specified.

```sql
SELECT round(42.4) AS result;
```

Returns `42`.

### Round to Decimal Places

Round a value to two decimal places.

```sql
SELECT round(42.4382, 2) AS result;
```

Returns `42.44`.

### Round to the Left of the Decimal Point

Use a negative number of decimal places to round to tens, hundreds, and so on.

```sql
SELECT round(1234.56, -2) AS result;
```

Returns `1200`.

## Related Documentation

- [TRUNC](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/trunc.md)
- [CEIL / CEILING](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ceil.md)
- [FLOOR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/floor.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
