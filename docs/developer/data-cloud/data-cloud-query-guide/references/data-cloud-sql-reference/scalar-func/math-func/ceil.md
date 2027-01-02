---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7cb6bad40b204301199bb590a4266216a58d40531e4493e9670505e94a279420
title: CEIL / CEILING
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/ceil.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/ceil.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b376d531396abf4073881e992eb8f51e8d15ec843314528748b17b86939b44ee
products:
  - Data 360
---

# `CEIL` / `CEILING`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the nearest integer greater than or equal to the argument. `CEILING` is an alias for `CEIL`.

## Syntax

```sql
ceil(<dp_or_numeric>)
ceiling(<dp_or_numeric>)
```

## Arguments

### Required

- `<dp_or_numeric>`: The double precision or numeric value to round up.

## Returns

Returns the rounded-up value by using the same data type as the input.

## Examples

### Round Up with CEIL

Round a value up to the nearest integer.

```sql
SELECT ceil(41.1) AS result;
SELECT ceil(-42.8) AS result;
```

Returns `42.0` and `-42.0`.

## Related Documentation

- [FLOOR](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/floor.md)
- [ROUND](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/round.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
