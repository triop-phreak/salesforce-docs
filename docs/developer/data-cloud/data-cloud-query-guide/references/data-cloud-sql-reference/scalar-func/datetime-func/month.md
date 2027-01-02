---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1835e6c6063bace684eb31725043b3c71f523f9497896967499427467d3b8a09
title: MONTH
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/month.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/month.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e2cbc46af203a218b2ab3ec76d57a6be6907adff157814e3be125fc7200b1099
products:
  - Data 360
---
# `MONTH`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the month field from a timestamp or interval. This function is equivalent to `EXTRACT(MONTH FROM ...)`.

## Syntax

```sql
month(<timestamp_or_interval>)
```

## Arguments

### Required

- `<timestamp_or_interval>`: For a timestamp, returns the month of the year; for an interval, returns the number of months.

## Returns

Returns the month as an `integer`.

## Examples

### Extract the Month from a Timestamp

Get the month of the year from a timestamp.

```sql
SELECT month(timestamp '2001-02-16 20:38:40') AS result;
```

Returns `2`.

### Extract the Month from an Interval

Get the number of months from an interval.

```sql
SELECT month(interval '6 months') AS result;
```

Returns `6`.

## Related Documentation

- [EXTRACT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
