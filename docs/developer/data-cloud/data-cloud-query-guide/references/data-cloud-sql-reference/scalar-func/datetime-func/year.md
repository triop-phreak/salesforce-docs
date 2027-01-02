---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dfbdfcebd7e2a99a53fa08fe1674dd3a1240a5d4d5f5ee0ba576eecb2e84bb53
title: YEAR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/year.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/year.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eaa3d185864abdfb554567d66995e3e280149ebf0934241dface2d40296da397
products:
  - Data 360
---
# `YEAR`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the year field from a timestamp or interval. This function is equivalent to `EXTRACT(YEAR FROM ...)`.

## Syntax

```sql
year(<timestamp_or_interval>)
```

## Arguments

### Required

- `<timestamp_or_interval>`: For a timestamp, returns the year; for an interval, returns the number of years.

## Returns

Returns the year as an `integer`.

## Examples

### Extract the Year from a Timestamp

Get the year from a timestamp.

```sql
SELECT year(timestamp '2001-02-16 20:38:40') AS result;
```

Returns `2001`.

### Extract the Year from an Interval

Get the number of years from an interval.

```sql
SELECT year(interval '8 years') AS result;
```

Returns `8`.

## Related Documentation

- [EXTRACT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
