---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 08cb9b81b57a5e36ba15da7bade3e79e539de1d8e4572111b340ccef9b7b3f08
title: WEEK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/week.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/week.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f5764712e6e05340afb8de8a9d08c85b9c2c6147d51355a255fe3ff5a208951
products:
  - Data 360
---
# `WEEK`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the ISO 8601 week number from a timestamp. This function is equivalent to `EXTRACT(WEEK FROM ...)`.

## Syntax

```sql
week(<timestamp>)
```

## Arguments

### Required

- `<timestamp>`: The timestamp to extract the week number from.

## Returns

Returns the ISO 8601 week number as an `integer`.

## Examples

### Extract the Week from a Timestamp

Get the ISO 8601 week number from a timestamp.

```sql
SELECT week(timestamp '2001-02-16 20:38:40') AS result;
```

Returns `7`.

## Related Documentation

- [EXTRACT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
