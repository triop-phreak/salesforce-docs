---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b52dd4e9829cf4f36d157bc432669f11bea60879546b7bfdd7aec284b5a7aab
title: MINUTE
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/data-cloud-query-guide/references/data-cloud-sql-reference/scalar-func/datetime-func/minute.md
canonical_url: https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/minute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc5173a9b8231cd550005351796922f6c3aa9de31e4122b7dc1f4c52d7b5ac15
products:
  - Data 360
---
# `MINUTE`

**Applies to:** ✅ Data 360 SQL ✅ Tableau Hyper API ✅ Data 360 Apps

Returns the minute field from a timestamp or interval. This function is equivalent to `EXTRACT(MINUTE FROM ...)`.

## Syntax

```sql
minute(<timestamp_or_interval>)
```

## Arguments

### Required

- `<timestamp_or_interval>`: For a timestamp, returns the minute of the hour; for an interval, returns the minute component.

## Returns

Returns the minute as an `integer`.

## Examples

### Extract the Minute from a Timestamp

Get the minute of the hour from a timestamp.

```sql
SELECT minute(timestamp '2001-02-16 20:38:40') AS result;
```

Returns `38`.

### Extract the Minute from an Interval

Get the minute component from an interval.

```sql
SELECT minute(interval '30 minutes') AS result;
```

Returns `30`.

## Related Documentation

- [EXTRACT](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/extract.md)
- [Date/Time Functions and Operators](https://developer.salesforce.com/docs/data/data-cloud-query-guide/references/dc-sql-reference/datetime-func.md)
