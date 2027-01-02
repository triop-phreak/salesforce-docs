---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d3e453e7e4c31773da76e9b69fe7d8fbed67382c5ec26d27d60b0df0acd6037
title: SQRT
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/sqrt.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/sqrt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 833b3b9c012b0b6ebd6458af49ff8b93767ecfe4490ad9a9daef1bd0af6ac91f
products:
  - Data 360
---
# `SQRT`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the square root of a number.

## Syntax

```sql
sqrt(<x>)
```

## Arguments

### Required

- `<x>`: The value to evaluate.

## Returns

Returns the square root as a `double precision` value.

## Considerations

- `sqrt` returns an error for negative arguments. To compute the root of a negative number, use [`cbrt`](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/cbrt.md), which accepts negative values.

## Examples

### Get a Square Root

Compute the square root of a value.

```sql
SELECT sqrt(2.0) AS result;
```

Returns `1.4142135623731`.

### Square Root of a Perfect Square

```sql
SELECT sqrt(4) AS result;
```

Returns `2`.

## Related Documentation

- [CBRT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/cbrt.md)
- [POWER](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/power.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
