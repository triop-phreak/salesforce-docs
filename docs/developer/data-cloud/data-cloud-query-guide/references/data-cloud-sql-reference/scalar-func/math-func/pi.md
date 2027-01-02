---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5e8dbe92384255cbb8147130fd1268d32c8d5dd799cc53cba20ab37fc26ac930
title: PI
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/math-func/pi.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/pi.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acca7d242d3cc134a50692ca8af2b9ef63433b10dd0937347e908861c92a0366
products:
  - Data 360
---
# `PI`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the constant π.

## Syntax

```sql
pi()
```

## Returns

Returns the value of π as a `double precision` value.

## Examples

### Get the Value of Pi

Return the π constant.

```sql
SELECT pi() AS result;
```

Returns `3.14159265358979`.

## Related Documentation

- [Trigonometric Functions](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/trigonometric-functions.md)
- [Mathematical Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/math-func.md)
