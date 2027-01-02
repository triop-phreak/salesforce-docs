---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8c2b662344231eb51865e9c8becbdb0b70a75a5c29010cd67091f74ef0fe51a5
title: WIDTH_BUCKET
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/width-bucket.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/width-bucket.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2d03e80daa8081c94ea47b400b34035ea64269794541e162bb13423aec825d09
products:
  - Data 360
---
# `WIDTH_BUCKET`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the bucket number to which an operand is assigned in a histogram of equal-width buckets.

## Syntax

```sql
width_bucket(<operand>, <b1>, <b2>, <count> int)
```

## Arguments

### Required

- `<operand>`: The value to assign to a bucket.
- `<b1>`: The lower bound of the histogram range.
- `<b2>`: The upper bound of the histogram range.
- `<count>`: The number of equal-width buckets spanning the range `b1` to `b2`.

## Returns

Returns the bucket number as an `int`. The lower bound `b1` is included in the first bucket. Returns `0` for an input below the range, or `count+1` for an input at or above the upper bound `b2`.

## Considerations

- `count` must be greater than zero, and `b1` and `b2` can't be equal. Otherwise, the function returns an error.
- Reverse bounds (`b1` greater than `b2`) to define a descending histogram.
- Arguments can mix numeric types.

## Examples

### Assign a Value to a Bucket

Determine which histogram bucket a value falls into.

```sql
SELECT width_bucket(5.35, 0.024, 10.06, 5) AS result;
```

Returns `3`.

### Value Below the Range

An operand less than the lower bound returns `0`.

```sql
SELECT width_bucket(-1, 0.1, 1.1, 5) AS result;
```

Returns `0`.

### Value at the Upper Bound

An operand at or above the upper bound returns `count+1`.

```sql
SELECT width_bucket(1.1, 0.1, 1.1, 5) AS result;
```

Returns `6`.

## Related Documentation

- [Numeric Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/numeric.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
