---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 14c48d3d0e80981dc822c52a04e686f1f2c3df20c9a59b2c5786ea021358a7af
title: RANDOM
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/random.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/random.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad0e3f1e1822a9e45f3af6af50c846fe3b16f8d968648802eb701f0fabb2df44
products:
  - Data 360
---
# `RANDOM`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns a pseudorandom value in the range 0.0 (inclusive) to 1.0 (exclusive).

## Syntax

```sql
random()
```

## Returns

Returns a pseudorandom value in the range `0.0 <= x < 1.0` as a `double precision` value.

## Considerations

- The characteristics of the returned values depend on the system implementation.
- `random()` isn't suitable for cryptographic applications.

## Examples

### Generate a Random Value

Return a pseudorandom value.

```sql
SELECT random() AS result;
```

Returns a value such as `0.6817331`.

## Related Documentation

- [Numeric Types](https://developer.salesforce.com/docs/data/data-cloud-query-guide/datatype/numeric.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
