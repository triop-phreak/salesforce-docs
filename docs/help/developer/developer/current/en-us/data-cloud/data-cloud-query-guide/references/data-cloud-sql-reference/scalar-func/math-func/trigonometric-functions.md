---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f28742ef0ec7a21292127a089d856232c8c0e15d1ba4fdf9f858f457a6d006b2
title: Trigonometric Functions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/trigonometric-functions.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/trigonometric-functions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d78ea5959eb385d6d009c691836eee2c4dab1f00c5aa7556f2613b68bf490171
products:
  - Data 360
---

# Trigonometric Functions

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Functions for computing trigonometric values. All arguments are in radians.

## Functions

| Function (radians) | Description              |
| :----------------- | :----------------------- |
| `acos(x)`          | inverse cosine           |
| `asin(x)`          | inverse sine             |
| `atan(x)`          | inverse tangent          |
| `atan2(y, x)`      | inverse tangent of `y/x` |
| `cos(x)`           | cosine                   |
| `cot(x)`           | cotangent                |
| `sin(x)`           | sine                     |
| `tan(x)`           | tangent                  |

## Returns

All trigonometric functions return values of type `double precision`.

## Considerations

- Arguments are expressed in radians. To convert degrees to radians, use [RADIANS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/radians.md).
- `asin` and `acos` require arguments in the range `-1` to `1`. An out-of-range argument returns an error.
- `cot(0)` returns `Infinity`.

## Examples

### Compute a Cosine

Compute the cosine of an angle in radians.

```sql
SELECT cos(0) AS result;
```

Returns `1`.

### Use PI to Express an Angle

Combine [`pi`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/pi.md) with a trigonometric function.

```sql
SELECT cot(0.25 * pi()) AS result;
```

Returns `1`.

## Related Documentation

- [DEGREES](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/degrees.md)
- [RADIANS](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/radians.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
