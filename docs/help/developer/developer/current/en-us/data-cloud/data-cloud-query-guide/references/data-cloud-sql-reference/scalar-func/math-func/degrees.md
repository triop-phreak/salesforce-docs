---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 41199bf9eae54cd90aaa036c8d2bf40026e816149062ba327858d0bc8b1f38d0
title: DEGREES
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/degrees.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/degrees.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a8d121de6bc82a40e168076fc54a82e976b485386551375f479cbd9b828a26c
products:
  - Data 360
---
# `DEGREES`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Converts a value in radians to degrees.

## Syntax

```sql
degrees(<dp>)
```

## Arguments

### Required

- `<dp>`: The double precision value in radians.

## Returns

Returns the equivalent value in degrees as a `double precision` value.

## Examples

### Convert Radians to Degrees

Convert an angle from radians to degrees.

```sql
SELECT degrees(0.5) AS result;
```

Returns `28.6478897565412`.

## Related Documentation

- [RADIANS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/radians.md)
- [Trigonometric Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/trigonometric-functions.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
