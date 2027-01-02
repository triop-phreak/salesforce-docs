---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 567f7f02c78e0a1ae20d289a1e9e96800f71cb28316af00ba4436f07b30a12f8
title: HOUR
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/hour.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/hour.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8e2cc606736d78c0c0c75281b84e39970158ceb1e9904423028fd06d167f8b71
products:
  - Data 360
---
# `HOUR`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the hour field from a timestamp or interval. This function is equivalent to `EXTRACT(HOUR FROM ...)`.

## Syntax

```sql
hour(<timestamp_or_interval>)
```

## Arguments

### Required

- `<timestamp_or_interval>`: For a timestamp, returns the hour of the day; for an interval, returns the hour component.

## Returns

Returns the hour as an `integer`.

## Examples

### Extract the Hour from a Timestamp

Get the hour of the day from a timestamp.

```sql
SELECT hour(timestamp '2001-02-16 20:38:40') AS result;
```

Returns `20`.

### Extract the Hour from an Interval

Get the hour component from an interval.

```sql
SELECT hour(interval '121 minutes') AS result;
```

Returns `2`.

## Related Documentation

- [EXTRACT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
