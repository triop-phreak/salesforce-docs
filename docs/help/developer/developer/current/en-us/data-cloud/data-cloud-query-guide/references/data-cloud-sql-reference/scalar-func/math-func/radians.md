---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f833e77d2d2d13ca8d74542e406f92285ee00d5d00acc248981977a6f00601d
title: RADIANS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/radians.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/radians.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce451c025af90326068e830062b668d69906b9ceb92c94525b0b0a31c6dca0f3
products:
  - Data 360
---
# `RADIANS`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Converts a value in degrees to radians.

## Syntax

```sql
radians(<x>)
```

## Arguments

### Required

- `<x>`: The value in degrees.

## Returns

Returns the equivalent value in radians as a `double precision` value.

## Examples

### Convert Degrees to Radians

Convert an angle from degrees to radians.

```sql
SELECT radians(45.0) AS result;
```

Returns `0.785398163397448`.

## Related Documentation

- [DEGREES](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/degrees.md)
- [Trigonometric Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/trigonometric-functions.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
