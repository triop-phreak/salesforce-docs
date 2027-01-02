---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 371b9d030f7ad51d8767ed196f0dc645f70687ace7f99c254ffe0f859df07f97
title: DAY
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/day.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/day.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b0b95ad58de142760923ef3fc290dadf1698e541b164b1a63d354cd56150abdc
products:
  - Data 360
---
# `DAY`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the day field from a timestamp or interval. This function is equivalent to `EXTRACT(DAY FROM ...)`.

## Syntax

```sql
day(<timestamp_or_interval>)
```

## Arguments

### Required

- `<timestamp_or_interval>`: For a timestamp, returns the day of the month; for an interval, returns the number of days.

## Returns

Returns the day as an `integer`.

## Examples

### Extract the Day from a Timestamp

Get the day of the month from a timestamp.

```sql
SELECT day(timestamp '2001-02-16 20:38:40') AS result;
```

Returns `16`.

### Extract the Day from an Interval

Get the number of days from an interval.

```sql
SELECT day(interval '42 days') AS result;
```

Returns `42`.

## Related Documentation

- [EXTRACT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
